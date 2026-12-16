"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const {timelineFor, dateOf, tracksFor} = require("../compilerbench/assets/publication.js");
const events = [0,1,2,3,4].map(i => ({key:"e"+i,date:"2026-12-16T07:00:0"+i+"Z"}));
const axis = events.map(dateOf);
const sample = (i,value=5) => ({event:"e"+i,state:"measured",value});
const gaps = track => track.nodes.map(n => n.kind);

test("no estimate before the first observation; carries preserve their original date", () => {
  const track = timelineFor(events,[sample(1),sample(3,7)],axis);
  assert.deepEqual(gaps(track),["measured","carried","measured","carried"]);
  assert.equal(track.nodes[0].time,axis[1]);
  assert.equal(track.nodes[1].original.time,axis[1]);
  assert.equal(track.nodes[3].original.time,axis[3]);
  assert.deepEqual(track.lines.map(s=>[s.from,s.to,s.value]),
                   [[axis[1],axis[2],5],[axis[2],axis[3],5],[axis[3],axis[4],7]]);
});

test("a failed observation stops its line, including subsequent empty dates", () => {
  const track = timelineFor(events,[sample(0),{event:"e2",state:"gap",value:0},sample(4,7)],axis);
  assert.deepEqual(gaps(track),["measured","carried","gap","measured"]);
  assert.deepEqual(track.lines.map(s=>[s.from,s.to]),[[axis[0],axis[1]]]);
});

test("simultaneous measurements retain both real rows without a chosen carry", () => {
  const same={key:"other",date:events[1].date};
  const track=timelineFor([...events,same],[sample(1,7),{event:"other",state:"measured",value:8}],axis);
  assert.deepEqual(track.nodes.map(x=>x.record.value),[7,8]);
  assert.deepEqual(gaps(track),["measured","measured"]);
  assert.equal(track.lines.length,0);
});

test("unknown publication date has no point or inferred carry", () => {
  const track = timelineFor([{key:"none",date:null}],[{event:"none",state:"measured",value:8}],axis);
  assert.equal(track.unknown.length,1);
  assert.equal(track.nodes.length,0);
  assert.equal(track.lines.length,0);
});

test("separate cohorts may share axis ticks but never lend an observation to each other", () => {
  const earlier=timelineFor([events[0]],[sample(0)],axis);
  const later=timelineFor([events[3]],[sample(3,9),sample(0,5)],axis); // e0 is not in this cohort.
  assert.equal(earlier.nodes.at(-1).original.time,axis[0]);
  assert.deepEqual(gaps(later),["measured","carried"]);
  assert.equal(later.nodes[0].time,axis[3]);
  assert.equal(later.lines.length,1);
});


test("same compiler family advances only on an unambiguous release; exact versions stay separate", () => {
  const a={id:"r12",family_id:"c-gcc",language:"C",compiler:"GCC",version:"12"},
        b={id:"r13",family_id:"c-gcc",language:"C",compiler:"GCC",version:"13"};
  const tracks=tracksFor([a,b],"family");
  assert.equal(tracks.length,1);
  assert.deepEqual(tracks[0].members,[a,b]);
  assert.deepEqual(tracksFor([a,b],"version").map(t=>t.id),["r12","r13"]);
  const track=timelineFor(events,[{...sample(0,9),series:a.id},{...sample(2,7),series:b.id}],axis);
  assert.deepEqual(track.nodes.map(x=>x.record.series),["r12","r12","r13","r13","r13"]);
  assert.equal(track.nodes.at(-1).original.record.series,"r13");
  const ambiguous=timelineFor(events,[{...sample(1,9),series:a.id},{...sample(1,7),series:b.id}],axis);
  assert.equal(ambiguous.nodes.length,2);
  assert.equal(ambiguous.lines.length,0);
});
