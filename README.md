
grey-ts-template
=================

A minimal template for creating GreyHack scripts and tools in TypeScript.

### Quickstart
1. Install dependencies: `npm install`
2. Write your scripts
3. Use `npm run transpile ./src/myEntryFile.ts` to transpile your code into greyscript.
4. You can now copy and paste the output file into the game
   - Alternatively use the [greybel](https://github.com/ayecue/greybel-rs) CLI tool or [Greybel VS](https://marketplace.visualstudio.com/items?itemName=ayecue.greybel-vs) extension to automatically push the file into the game.

### Things to note
If you want to extend the primitive types with custom methods, in the game/greyscript you would just have to do:
```lua
string.myfunc = function()
	return "test"
end function
```

But here in TypeScript it's a 2 step process. First add the typing for that method in the `extensions.d.ts`:

```ts
interface String {
	myfunc(): string;
}
```

Then in your code, you implement the method like this:
```ts
String.prototype.myFunc = function() {
	return "test";
}

```
Look at the [transpiler's](https://github.com/OkkaOk/grey-ts) repository for more information.

## Links

- [@grey-ts/transpiler](https://www.npmjs.com/package/@grey-ts/transpiler)
- [@grey-ts/types](https://www.npmjs.com/package/@grey-ts/types)
- [Issues](https://github.com/OkkaOk/grey-ts/issues) Send issues to the transpiler's repository

### License
- MIT — see LICENSE in the repository.
