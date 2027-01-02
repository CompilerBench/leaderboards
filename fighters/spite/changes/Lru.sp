package Jobs

state LruEntry
{
	older: *LruEntry,
	newer: *LruEntry,
	next: *LruEntry,
	key: uint32,
	value: uint32,
	insertedAt: uint32
}

state LruCache
{
	entries: ZeroedAllocator<LruEntry>,
	buckets: ZeroedAllocator<*LruEntry>,
	oldest: *LruEntry,
	newest: *LruEntry,
	expired: *LruEntry,
	count: uint32,
	capacity: uint32
}

LruCache::(capacity: uint32)
{
	this.entries.Alloc(capacity);
	this.buckets.Alloc(capacity);
	this.oldest = null;
	this.newest = null;
	this.expired = null;
	this.count = 0;
	this.capacity = capacity;
}

LruCache::delete
{
	this.entries.Dealloc(this.capacity);
	this.buckets.Dealloc(this.capacity);
}

**LruEntry LruCache::FindLink(key: uint32)
{
	link := this.buckets[key % this.capacity];
	while (link~ && link~.key != key) link = link~.next@;

	return link;
}

LruCache::Unlink(entry: *LruEntry)
{
	if (entry.older) entry.older.newer = entry.newer;
	else this.oldest = entry.newer;

	if (entry.newer) entry.newer.older = entry.older;
	else this.newest = entry.older;
}

LruCache::LinkNewest(entry: *LruEntry)
{
	entry.older = this.newest;
	entry.newer = null;

	if (this.newest) this.newest.newer = entry;
	else this.oldest = entry;
	this.newest = entry;
}

LruCache::Remove(entry: *LruEntry)
{
	this.Unlink(entry);
	this.FindLink(entry.key)~ = entry.next;
}

LruCache::Expire(entry: *LruEntry)
{
	this.Remove(entry);
	entry.next = this.expired;
	this.expired = entry;
}

*LruEntry LruCache::CreateEntry()
{
	if (this.expired)
	{
		entry := this.expired;
		this.expired = entry.next;
		return entry;
	}

	if (this.count == this.capacity)
	{
		entry := this.oldest;
		this.Remove(entry);
		return entry;
	}

	entry := this.entries[this.count];
	this.count += 1;
	return entry;
}

*LruEntry LruCache::Find(key: uint32, now: uint32)
{
	entry := this.FindLink(key)~;
	if (!entry) return null;

	if (now - entry.insertedAt >= this.capacity)
	{
		this.Expire(entry);
		return null;
	}

	this.Unlink(entry);
	this.LinkNewest(entry);
	return entry;
}

LruCache::Insert(key: uint32, value: uint32, now: uint32)
{
	entry := this.CreateEntry();
	entry.key = key;
	entry.value = value;
	entry.insertedAt = now;
	entry.next = null;

	this.LinkNewest(entry);
	this.FindLink(key)~ = entry;
}

uint32 Lru(seed: uint32, capacity: uint32, steps: uint32)
{
	random := Random:{seed};
	cache := LruCache(capacity);
	defer delete cache;

	hash := uint32(0);
	for (i .. steps)
	{
		x := random.Next();
		key := (x >> 8) % (capacity * 2);
		value := uint32(1);

		entry := cache.Find(key, i);
		if (entry) value = entry.value;
		else cache.Insert(key, x, i);
		hash = HashCombine(hash, value);
	}
	return hash;
}
