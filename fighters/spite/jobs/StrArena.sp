package StrArena

import Arena

state StrArena
{
	next: *byte,
	curr: Allocated,
	prev: []Allocated,
	allocatedSize: uint = 0x1000
}

StrArena::()
{
	this.CreateCurr();
}

StrArena::delete
{
	this.curr.alloc.Dealloc(this.allocatedSize);
	for (allocated in this.prev) allocated.alloc.Dealloc(this.allocatedSize);
	delete this.prev;
}

StrArena::CreateCurr()
{
	this.curr = Allocated(this.allocatedSize);
	this.next = this.curr.alloc.ptr;
}

StrArena::Expand()
{
	this.prev.Add(this.curr);
	this.CreateCurr();
}

string StrArena::Copy(str: string)
{
	if (this.next + str.count > this.curr.end) this.Expand();

	copied := string(str.count, this.next);
	copy_bytes(copied[0], str[0], str.count);
	this.next = this.next + str.count;
	return copied;
}
