package Jobs

MemorySize := 256;
StackSize := 16;
SlotCount := 4;

source := [
	"get 0 push 1664525 mul push 1013904223 add set 0",
	"get 0 push 13 shr push 255 and set 2",
	"get 2 load get 0 xor push 5 rot get 2 store",
	"get 1 get 2 load add set 1",
	"get 3 push 4294967295 add set 3",
	"get 3 jump 0 halt"
];

enum OpCode: uint32
{
	Push,
	Get,
	Set,
	Load,
	Store,
	Add,
	Mul,
	Xor,
	And,
	Shr,
	Rot,
	Jump,
	Halt
}

state Instruction
{
	op: OpCode,
	operand: uint32
}

OpCode ParseOpCode(name: string)
{
	if (name == "push") return OpCode.Push;
	if (name == "get") return OpCode.Get;
	if (name == "set") return OpCode.Set;
	if (name == "load") return OpCode.Load;
	if (name == "store") return OpCode.Store;
	if (name == "add") return OpCode.Add;
	if (name == "mul") return OpCode.Mul;
	if (name == "xor") return OpCode.Xor;
	if (name == "and") return OpCode.And;
	if (name == "shr") return OpCode.Shr;
	if (name == "rot") return OpCode.Rot;
	if (name == "jump") return OpCode.Jump;
	return OpCode.Halt;
}

ParseInstructions(instructions: []Instruction, line: string)
{
	reader := TextReader(line);
	while (!reader.IsDone())
	{
		instruction := Instruction();
		instruction.op = ParseOpCode(reader.ReadUntil(' '));
		instruction.operand = reader.ReadUInt();
		reader.SkipSpaces();
		instructions.Add(instruction);
	}
}

uint32 Execute(instruction: *Instruction, memory: *uint32, stack: *uint32, slots: *uint32)
{
	start := instruction;
	while (true)
	{
		op := instruction.op;
		operand := instruction.operand;
		instruction = instruction[1];
		switch (op)
		{
			case (OpCode.Push)
			{
				stack = stack[1];
				stack~ = operand;
			}
			case (OpCode.Get)
			{
				stack = stack[1];
				stack~ = slots[operand]~;
			}
			case (OpCode.Set)
			{
				slots[operand]~ = stack~;
				stack = stack[-1];
			}
			case (OpCode.Load) stack~ = memory[stack~]~;
			case (OpCode.Store)
			{
				memory[stack~]~ = stack[-1]~;
				stack = stack[-2];
			}
			case (OpCode.Add)
			{
				stack = stack[-1];
				stack~ = stack~ + stack[1]~;
			}
			case (OpCode.Mul)
			{
				stack = stack[-1];
				stack~ = stack~ * stack[1]~;
			}
			case (OpCode.Xor)
			{
				stack = stack[-1];
				stack~ = stack~ ^ stack[1]~;
			}
			case (OpCode.And)
			{
				stack = stack[-1];
				stack~ = stack~ & stack[1]~;
			}
			case (OpCode.Shr)
			{
				stack = stack[-1];
				stack~ = stack~ >> stack[1]~;
			}
			case (OpCode.Rot)
			{
				stack = stack[-1];
				stack~ = (stack~ << stack[1]~) | (stack~ >> (32 - stack[1]~));
			}
			case (OpCode.Jump)
			{
				if (stack~) instruction = start[operand];
				stack = stack[-1];
			}
			case (OpCode.Halt) return slots[1]~;
		}
	}
	return 0;
}

uint32 Vm(seed: uint32, loops: uint32)
{
	instructions := []Instruction;
	defer delete instructions;
	for (line in source) ParseInstructions(instructions, line);

	memory := ZeroedAllocator<uint32>().Alloc(MemorySize);
	defer memory.Dealloc(MemorySize);
	stack := ZeroedAllocator<uint32>().Alloc(StackSize);
	defer stack.Dealloc(StackSize);
	slots := ZeroedAllocator<uint32>().Alloc(SlotCount);
	defer slots.Dealloc(SlotCount);

	slots[0]~ = seed;
	slots[3]~ = loops;
	return Execute(instructions[0]@, memory[0], stack[0], slots[0]);
}
