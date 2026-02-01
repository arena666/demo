// Simple unit test example
function add(a: number, b: number): number {
    return a + b;
}

function testAdd(): void {
    const result = add(2, 3);
    console.assert(result === 5, 'add(2, 3) should equal 5');
    console.log('✓ Test passed: add(2, 3) = 5');
}

testAdd();