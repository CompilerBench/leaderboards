/* Publication/date view. Missing observations are never numerical samples. */
(function () {
  "use strict";
  function dateOf(e) {
    return typeof e.date === "string" && Number.isFinite(Date.parse(e.date)) ? Date.parse(e.date) : null;
  }
  function timelineFor(events, records, timelineDates) {
    const byId = new Map(events.map(e => [e.key, e]));
    const byTime = new Map();
    const unknown = [];
    for (const record of records) {
      const event = byId.get(record.event);
      if (!event) continue;
      const t = dateOf(event);
      const node = {event, record, time:t};
      if (t === null) unknown.push(node);
      else {
        if (!byTime.has(t)) byTime.set(t, []);
        byTime.get(t).push(node);
      }
    }
    const dates = [...new Set([...timelineDates, ...byTime.keys()])].sort((a,b) => a-b);
    const nodes = [], lines = [];
    let last = null, prev = null;
    for (const t of dates) {
      const batch = byTime.get(t) || [];
      const measured = batch.filter(n => n.record.state === "measured" && Number.isFinite(n.record.value));
      const gaps = batch.filter(n => !measured.includes(n));
      // A gap (or conflicting simultaneous batches for the same series) stops
      // the carried series. It never creates a fake 0 or a line across a failure.
      const breakHere = gaps.length > 0 || measured.length > 1;
      if (last && prev !== null && prev < t && !breakHere) {
        lines.push({from:prev, to:t, value:last.record.value, original:last});
      }
      for (const n of measured) nodes.push({...n, kind:"measured"});
      for (const n of gaps) nodes.push({...n, kind:"gap"});
      if (breakHere) {
        last = null;
      } else if (measured.length === 1) {
        last = measured[0];
      } else if (!batch.length && last) {
        nodes.push({time:t, kind:"carried", original:last, event:last.event, record:last.record});
      }
      prev = t;
    }
    return {nodes, lines, unknown};
  }

  function tracksFor(series, mode) {
    const tracks = new Map();
    for (const release of series) {
      const key = mode === "version" ? release.id : release.family_id;
      if (!tracks.has(key)) tracks.set(key, {id:key, language:release.language, compiler:release.compiler, members:[]});
      tracks.get(key).members.push(release);
    }
    return [...tracks.values()];
  }

  if (typeof module !== "undefined" && module.exports) module.exports = {dateOf, timelineFor, tracksFor};
  if (typeof document === "undefined") return;
  const payload = document.getElementById("timeline-payload");
  if (!payload) return;
  const model = JSON.parse(payload.textContent);
  const controls = document.getElementById("timeline-controls");
  const scopeEl = document.getElementById("timeline-scope");
  const benchEl = document.getElementById("timeline-benchmark");
  const modeEl = document.getElementById("timeline-track-mode");
  const choices = document.getElementById("timeline-choices");
  const description = document.getElementById("timeline-description");
  const display = document.getElementById("timeline-display");
  const link = document.getElementById("timeline-link");
  const shareStatus = document.getElementById("timeline-share-status");
  const params = new URLSearchParams(location.search);
  const palette = ["#76e2bc","#aebdff","#ffc480","#f2a8c8","#97d9ff","#d1e18a"];
  const remembered = new Map();
  let scope = params.get("ct") === "preview" && model.preview.length ? "preview" : "official";
  let trackMode = params.get("cf") === "version" ? "version" : "family";
  let board = null;
  let selected = new Set();
  const $ = (tag, text, attrs={}) => {
    const node = document.createElement(tag);
    if (text !== null) node.textContent = text;
    for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,String(v));
    return node;
  };
  const svgNode = (tag, attrs={}, text=null) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg",tag);
    for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,String(v));
    if (text !== null) node.textContent = text;
    return node;
  };
  const fmt = (n) => Number(n).toLocaleString("en-US",{maximumFractionDigits:3});
  const fullDate = t => new Date(t).toISOString().replace(".000Z","Z").replace("T"," ");
  const stateName = s => ({measured:"Measured",carried:"Carried, not measured",gap:"No qualified result"}[s] || s);
  const languageName = s => s.language+" · "+s.label;
  const age = ms => ms >= 3_600_000 ? fmt(ms/3_600_000)+" h" : ms >= 60_000 ? fmt(ms/60_000)+" min" : fmt(ms/1000)+" s";
  const currentKey = () => scope+":"+board.id;

  function shareURL() {
    const url = new URL(location.href);
    url.searchParams.set("ct",scope);
    url.searchParams.set("cb",board.id);
    url.searchParams.set("cf",trackMode);
    url.searchParams.set("cs",[...selected].sort().join(","));
    url.hash = "compare";
    return url;
  }
  function syncURL() {
    const url = shareURL();
    // Don't jump from a different deep link when the page first initializes.
    url.hash = location.hash;
    history.replaceState(null,"",url);
  }
  function axes(figure, group, results, dates, colors, seriesMap, details) {
    const small = matchMedia("(max-width: 600px)").matches;
    const W = small ? 350 : 705;
    const H = 208, L = small ? 55 : 70, R = W-17, T = 16, B = 165;
    const start = dates[0], end = dates[dates.length-1];
    const real = results.flatMap(result => result.track.nodes.filter(n => n.kind !== "gap"));
    if (!real.length) return null;
    const vals = real.map(n => n.record.value);
    const min = Math.min(...vals), max = Math.max(...vals);
    const pad = Math.max((max-min)*.17,Math.abs(max)*.02,0.0001);
    const lo = Math.max(0,min-pad), hi = group.unit === "%" ? Math.min(100,max+pad) : max+pad;
    const x = t => L+(R-L)*(start === end ? .5 : (t-start)/(end-start));
    const y = v => B-(B-T)*(v-lo)/(hi-lo);
    const graphic = svgNode("svg",{viewBox:"0 0 "+W+" "+H,role:"group","aria-label":group.title+" time plot"});
    graphic.appendChild(svgNode("title",{},group.title+" time plot"));
    for (let i=0;i<4;i++) {
      const sy=T+(B-T)*i/3;
      const value=hi-(hi-lo)*i/3;
      graphic.append(svgNode("line",{x1:L,x2:R,y1:sy,y2:sy,class:"timeline-grid"}),
                     svgNode("text",{x:L-5,y:sy+4,"text-anchor":"end"},fmt(value)));
    }
    const ticks = dates.length <= (small?2:5) ? dates :
      [...new Set([start, ...(small?[]:dates.filter((_,i) => i && i % Math.ceil(dates.length/4) === 0)),end])];
    const compact = end-start < 24*3600000;
    for (const t of ticks) {
      const iso=new Date(t).toISOString();
      const value=compact ? (end-start < 10000 ? iso.slice(11,23) : iso.slice(11,19)) : iso.slice(0,10);
      const tx=x(t);
      graphic.append(svgNode("line",{x1:tx,x2:tx,y1:T,y2:B,class:"timeline-grid"}),
                     svgNode("text",{x:tx,y:B+20,"text-anchor":start===end?"middle":t===start?"start":t===end?"end":"middle"},value));
    }
    function interact(g, tip) {
      g.setAttribute("tabindex","0");
      g.setAttribute("role","button");
      g.setAttribute("aria-label",tip);
      g.appendChild(svgNode("title",{},tip));
      const select=() => { details.textContent=tip; };
      for (const evt of ["focus","pointerenter","click"]) g.addEventListener(evt,select);
      g.addEventListener("keydown",event => {
        if (event.key==="Enter" || event.key===" ") {
          event.preventDefault();
          select();
        }
      });
    }
    for (const result of results) {
      const color=colors.get(result.id);
      for (const span of result.track.lines) {
        const s=seriesMap.get(span.original.record.series);
        const p={x1:x(span.from),x2:x(span.to),y1:y(span.value),y2:y(span.value)};
        const g=svgNode("g",{class:"timeline-interactive timeline-span"});
        g.append(svgNode("line",{...p,class:"timeline-hit"}),
                 svgNode("line",{...p,stroke:color,class:"timeline-carry-line"}));
        interact(g,languageName(s)+": "+fmt(span.value)+" "+group.unit+
          " carried; no new result. Original "+(scope==="official"?"publication ":"local capture ")+fullDate(span.original.time)+
          ". Measurement began "+span.original.event.measured_at+". Carried for "+age(span.to-span.original.time)+" to this tick.");
        graphic.appendChild(g);
      }
    }
    for (const result of results) {
      const color=colors.get(result.id);
      for (const n of result.track.nodes) {
        if (n.kind==="carried") continue; // The line and table suffice: no synthetic dot.
        const s=seriesMap.get(n.record.series);
        const tx=x(n.time);
        const actual=n.kind==="measured";
        const gap=n.kind==="gap";
        const ty=gap ? B : y(n.record.value);
        const g=svgNode("g",{class:"timeline-interactive timeline-point", "data-observation":n.kind});
        g.appendChild(svgNode("circle",{cx:tx,cy:ty,r:14,class:"timeline-dot-hit"}));
        if (actual) {
          g.appendChild(svgNode("circle",{cx:tx,cy:ty,r:6.4,fill:color,class:"timeline-measured-dot"}));
        } else if (gap) {
          g.appendChild(svgNode("path",{d:"M "+(tx-4)+" "+(ty-4)+" l 8 8 m -8 0 l 8 -8",class:"timeline-gap-dot"}));
        }
        const original=n.time;
        const hz=scope==="official"?"publication":"local capture";
        const ci=n.record.ci95;
        const tip=gap ? languageName(s)+": no qualified result at "+fullDate(n.time)+". "+(n.record.reason || "Gap.")
          : languageName(s)+": "+fmt(n.record.value)+" "+group.unit+". "+stateName(n.kind)+" at "+fullDate(n.time)
            +". Original "+hz+" "+fullDate(original)+". Measurement began "+n.event.measured_at
            +". "+n.record.n+" verified samples."+(ci?" 95% interval "+fmt(ci[0])+"–"+fmt(ci[1])+" "+group.unit+".":"");
        interact(g,tip);
        graphic.appendChild(g);
      }
    }
    return graphic;
  }

  function dataTable(group, results, seriesMap) {
    const details=$("details",null,{class:"timeline-table"});
    details.appendChild($("summary","Points and original evidence"));
    const table=$("table",null,{"aria-label":group.title+" evidence"});
    const header=$("tr",null);
    for(const name of ["Language / tool","Value","State","Axis date (UTC)","Original date (UTC)","Measurement and source"]) {
      header.appendChild($("th",name,{scope:"col"}));
    }
    const head=$("thead",null);
    head.appendChild(header);
    table.appendChild(head);
    const body=$("tbody",null);
    for(const result of results) {
      for(const n of [...result.track.nodes,...result.track.unknown.map(x=>({...x,kind:"unknown"}))]) {
        const s=seriesMap.get(n.record.series);
        const tr=$("tr",null,{"data-timeline-row":n.kind});
        const axis=n.time===null?"Publication time unknown":fullDate(n.time);
        const original=n.original?fullDate(n.original.time):n.time===null?"Unknown":axis;
        const val=Number.isFinite(n.record.value)?fmt(n.record.value)+" "+group.unit:(n.record.reason||"No qualified measurement");
        const label=n.kind==="unknown"?"Not shown on the time axis":stateName(n.kind);
        tr.append($("th",languageName(s),{scope:"row"}),$("td",val),$("td",label),$("td",axis),$("td",original));
        const td=$("td",n.event.measured_at+" · ");
        td.appendChild($("a","Raw",{href:n.event.raw}));
        if(n.event.proof) {
          td.appendChild(document.createTextNode(" · "));
          td.appendChild($("a","Pages receipt",{href:n.event.proof}));
        }
        tr.appendChild(td);
        body.appendChild(tr);
      }
    }
    table.appendChild(body);
    const scroller=$("div",null,{class:"timeline-scroll"});
    scroller.appendChild(table);
    details.appendChild(scroller);
    return details;
  }

  function seriesFor(b) {
    const m = new Map();
    for (const g of b.groups) for (const s of g.series) m.set(s.id,s);
    return [...m.values()].sort((a,b) => languageName(a).localeCompare(languageName(b),"en"));
  }
  function show() {
    display.replaceChildren();
    const all=seriesFor(board), map=new Map(all.map(x=>[x.id,x]));
    const colors=new Map(tracksFor(all,trackMode).map((s,i)=>[s.id,palette[i%palette.length]]));
    description.textContent=board.description+(scope==="preview"
      ?" This local recording is not publicly timed or ranked."
      :" Panels use their own scale and may differ in workload or hardware. The date aligns uploads, not rank.")+
      (trackMode==="family"?" A family can advance to a newer release inside one cohort. When several releases share a tick, all are shown and its carry pauses.":"");
    if(!selected.size) {
      display.appendChild($("p","Choose one or more toolchains to compare.",{class:"timeline-empty",role:"status"}));
      return;
    }
    const events=board.axis_events || board.groups.flatMap(g=>g.events);
    const dates=[...new Set(events.map(dateOf).filter(t=>t!==null))].sort((a,b)=>a-b);
    let shown=0;
    for(const g of board.groups) {
      const choices=g.series.filter(s=>selected.has(s.id));
      if(!choices.length) continue;
      shown++;
      const tracks=tracksFor(choices,trackMode).map(t=>{
        const ids=new Set(t.members.map(s=>s.id));
        return {...t,track:timelineFor(g.events,g.observations.filter(p=>ids.has(p.series)),dates)};
      });
      const panel=$("figure",null,{class:"timeline-lane","data-timeline-lane":g.id});
      const title=$("figcaption",null);
      title.append($("strong",g.title),$("span"," · "+g.unit+
        (g.direction==="lower"?" · lower is better":g.direction==="higher"?" · higher is better":" · checks only")));
      panel.appendChild(title);
      const legend=$("ul",null,{class:"timeline-track-legend","aria-label":"Toolchains shown"});
      for (const track of tracks) {
        const dot=$("span",null,{class:"timeline-swatch","aria-hidden":"true"});
        dot.style.backgroundColor=colors.get(track.id);
        const item=$("li",null);
        const label=track.members.length===1?languageName(track.members[0]):
          track.language+" · "+track.compiler+" ("+track.members.length+" selected releases)";
        item.append(dot,document.createTextNode(label));
        legend.appendChild(item);
      }
      panel.appendChild(legend);
      const details=$("output","Focus or tap a point or dashed line for its original evidence.",{"aria-live":"polite"});
      const graphic=axes(panel,g,tracks,dates,colors,map,details);
      if (graphic) {
        panel.appendChild(graphic);
        panel.appendChild($("p",scope==="official"?"GitHub Pages publication time (UTC)":"Local evidence recording time (UTC, not published)",
                           {class:"timeline-axis-label"}));
        panel.appendChild(details);
      } else {
        panel.appendChild($("p","No selected measured point has a verified date. See the evidence below; no date is inferred.",{class:"timeline-empty"}));
      }
      panel.appendChild(dataTable(g,tracks,map));
      display.appendChild(panel);
    }
    if (!shown) display.appendChild($("p","No cohort contains the selected toolchains.",{class:"timeline-empty"}));
  }

  function drawChoices() {
    choices.replaceChildren();
    const all=seriesFor(board);
    const groups=new Map();
    for(const item of all) {
      if(!groups.has(item.language)) groups.set(item.language,[]);
      groups.get(item.language).push(item);
    }
    for(const [language,list] of groups) {
      const cluster=$("div",null,{class:"timeline-language"});
      const heading=$("label",null,{class:"timeline-language-label"});
      const parent=$("input",null,{type:"checkbox","aria-label":"Select all "+language+" toolchains","data-language":language});
      heading.append(parent,document.createTextNode(" "+language));
      cluster.appendChild(heading);
      const buttons=new Map(), families=[];
      function updateControls(){
        const count=list.filter(s=>selected.has(s.id)).length;
        parent.checked=count===list.length;
        parent.indeterminate=count>0&&count<list.length;
        for(const {parent:group, ids} of families){
          const n=ids.filter(id=>selected.has(id)).length;
          group.checked=n===ids.length;
          group.indeterminate=n>0&&n<ids.length;
        }
      }
      function batch(ids,checked){
        for(const id of ids) {
          buttons.get(id).checked=checked;
          if(checked) selected.add(id); else selected.delete(id);
        }
        updateControls();
        changed();
      }
      for(const family of tracksFor(list,"family")){
        const row=$("div",null,{class:"timeline-family"});
        const ids=family.members.map(s=>s.id);
        if(ids.length>1){
          const label=$("label",null,{class:"timeline-family-label"});
          const group=$("input",null,{type:"checkbox","aria-label":"Select all "+language+" "+family.compiler+" releases"});
          label.append(group,document.createTextNode(" "+family.compiler+" family"));
          row.appendChild(label);
          families.push({parent:group,ids});
          group.addEventListener("change",()=>batch(ids,group.checked));
        }
        for(const item of family.members){
          const label=$("label",null,{class:"timeline-choice"});
          const input=$("input",null,{type:"checkbox","aria-label":languageName(item),"data-series":item.id});
          input.checked=selected.has(item.id);
          buttons.set(item.id,input);
          label.append(input,document.createTextNode(" "+item.label));
          row.appendChild(label);
          input.addEventListener("change",()=>{
            if(input.checked) selected.add(item.id); else selected.delete(item.id);
            updateControls();
            changed();
          });
        }
        cluster.appendChild(row);
      }
      parent.addEventListener("change",()=>batch(list.map(s=>s.id),parent.checked));
      updateControls();
      choices.appendChild(cluster);
    }
  }

  function changed() {
    remembered.set(currentKey(),new Set(selected));
    show();
    syncURL();
    shareStatus.textContent="";
    link.parentElement.hidden=true;
  }
  function chooseBenchmark(preferred, shared=null) {
    const candidates=model[scope];
    board=candidates.find(b=>b.id===preferred) || candidates.find(b=>b.id===model.default) || candidates[0];
    benchEl.replaceChildren();
    if (!board) {
      choices.replaceChildren();
      display.replaceChildren($("p","No timestamped publication is available in this view.",{class:"timeline-empty"}));
      return;
    }
    for(const b of candidates) benchEl.appendChild($("option",b.title,{value:b.id}));
    benchEl.value=board.id;
    const actual=new Set(seriesFor(board).map(s=>s.id));
    const before=shared===null?remembered.get(currentKey()):shared;
    selected=before===undefined?actual:new Set([...before].filter(id=>actual.has(id)));
    drawChoices();
    show();
  }
  scopeEl.value=scope;
  modeEl.value=trackMode;
  modeEl.addEventListener("change",()=>{ trackMode=modeEl.value; if(board) changed(); });
  if(!model.preview.length) scopeEl.querySelector('[value="preview"]').disabled=true;
  controls.hidden=false;
  chooseBenchmark(params.get("cb"),params.has("cs")?params.get("cs").split(",").filter(Boolean):null);
  scopeEl.addEventListener("change",()=>{
    if(board) remembered.set(currentKey(),new Set(selected));
    scope=scopeEl.value;
    chooseBenchmark(model.default);
    if(board) changed();
  });
  benchEl.addEventListener("change",()=>{
    if(board) remembered.set(currentKey(),new Set(selected));
    chooseBenchmark(benchEl.value);
    if(board) changed();
  });
  document.getElementById("timeline-copy").addEventListener("click",async()=>{
    if(!board) return;
    const url=shareURL().href;
    try {
      await navigator.clipboard.writeText(url);
      shareStatus.textContent="Comparison link copied.";
    } catch (_) {
      link.parentElement.hidden=false;
      link.value=url;
      link.focus();
      link.select();
      shareStatus.textContent="Copy the selected comparison link.";
    }
  });
  matchMedia("(max-width: 600px)").addEventListener("change",()=>{ if(board) show(); });
})();

