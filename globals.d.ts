interface RegExp { }
interface CallableFunction { }
interface NewableFunction { }
interface IArguments { }
interface Boolean { }

interface String {
	indexOf(value: string, offset?: number): number | null;
	indexes(): Array<number>;
	insert(index: number, value: string): string;
	isMatch(pattern: string, regexOptions?: string): number;
	lastIndexOf(value: string): number;
	len(): number;
	lower(): string;
	matches(pattern: string, regexOptions?: string): Record<number, string>;
	remove(value: string): string;
	replace(pattern: string, newValue: string, regexOptions?: string): string;
	toInt(): string | number;
	trim(): string;
	upper(): string;
	val(): number;
	values(): Array<string>;
}

interface Number {

}

type PropertyKey = number | string;
interface Object {
	hasIndex(key: PropertyKey): boolean;
	indexOf(value: any): any;
	indexes(): Array<PropertyKey>;
	/** Returns the number of items inside the object */
	len(): number;
}

interface Array<T> {
	hasIndex(index: number): boolean;
	indexOf(value: T, offset?: number): number | null;
	indexes(): Array<number>;
	insert(index: number, value: T): Array<T>;
	join(delimiter: string): string;
	len(): number;
	pop(): T;
	pull(): T;
	push(value: T): Array<T>;
	remove(index: number): null;
	replace(oldValue: T, newValue: T, maxCount?: number): Array<T>;
	reverse(): null;
	shuffle(): null;
	sort(key: PropertyKey, ascending?: boolean): Array<T>;
	sum(): number;
	values(): Array<T>;
}


interface Function {

}

declare var String: { readonly prototype: String; };
declare var Number: { readonly prototype: Number; };
declare var Boolean: { readonly prototype: Number; };
declare var Object: { readonly prototype: Object; };
declare var Array: { readonly prototype: Array<any>; };
declare var Function: { readonly prototype: Function; };

declare function abs(value: number): number;
declare function acos(value: number): number;
declare function activeUser(): string;
declare function asin(value: number): number;
declare function atan(y: number, x?: number): number;
declare function bitAnd(a: number, b: number): number;
declare function bitOr(a: number, b: number): number;
declare function bitXor(a: number, b: number): number;
declare function bitwise(operator: "~" | "&" | "|" | "^" | "<<" | ">>" | ">>>", a: number, b?: number): number;
declare function cd(path: string): string;
declare function ceil(value: number): number;
declare function char(code: number): string;
declare function clearScreen(): null;
declare function code(char: string): number;
declare function commandInfo(commandName: string): string;
declare function cos(value: number): number;
declare function currentDate(): string;
declare function currentPath(): string;
declare function exit(message?: string): null;
declare function floor(value: number): number;
declare function formatColumns(columns: string): string;
declare function getCtf(user: string, password: string, eventName: string): CtfEvent | string;
declare function getCustomObject(): Record<string, any>;
declare function getShell(username?: string, password?: string): Shell | null;
declare function getSwitch(ip: string): Router | null;
declare function hash(value: any): number;
declare function homeDir(): string;
declare function importCode(path: string): null;
declare function includeLib(path: string): Crypto | Metaxploit | Service | BlockChain | AptClient | SmartAppliance | TrafficNet | null;
declare function isValidIp(ip: string): number;
declare function launchPath(): string;
declare function log(value: number, base?: number): number;
declare function mailLogin(user: string, pass: string): MetaMail | string | null;
declare function md5(value: string): string;
declare function nslookup(webAddress: string): string;
declare function parentPath(path: string): string;
declare function pi(): number;
declare function print(value: any, replaceText?: boolean): null;
declare function programPath(): string;
declare function range(start: number, end?: number, increment?: number): Array<number>;
declare function resetCtfPassword(newPassword: string): true | string;
declare function rnd(seed?: number): number;
declare function round(value: number, fixed?: number): number;
declare function sign(value: number): number;
declare function sin(value: number): number;
declare function slice<T extends Array<any> | string>(value: T, startIndex?: number, endIndex?: number): T extends string ? string : T;
declare function sqrt(value: number): number;
declare function str(value: any): string;
declare function tan(value: number): number;
declare function time(): number;
declare function userBankNumber(): string | null;
declare function userInput(message?: string, isPassword?: boolean, anyKey?: boolean, addToHistory?: boolean): string;
declare function userMailAddress(): string | null;
declare function wait(seconds: number): null;
declare function whois(ip: string): string;
declare function yield(): null;

type OtherTypeMap = {
	"null": null,
	"pcomputer": unknown,
	"pfile": unknown,
	"prouter": unknown,
	"number": number,
	"list": Array<any>,
	"map": Record<string, any>,
	"function": Function,
	"string": string,
};

type ClassIDMap = {
	"aptClientLib": AptClient,
	"blockChainLib": BlockChain,
	"ctfEvent": CtfEvent,
	"coin": Coin,
	"computer": Computer,
	"ftpComputer": FtpComputer,
	"cryptoLib": Crypto;
	"debugLibrary": DebugLibrary,
	"file": File,
	"ftpFile": FtpFile,
	"MetaLib": MetaLib,
	"MetaMail": MetaMail,
	"MetaxploitLib": Metaxploit,
	"NetSession": NetSession,
	"port": Port,
	"router": Router,
	"service": Service,
	"shell": Shell,
	"ftpShell": FtpShell,
	"SmartAppliance": SmartAppliance,
	"subwallet": SubWallet,
	"TrafficNet": TrafficNet,
	"wallet": Wallet;
};

type GameTypeMap = ClassIDMap & OtherTypeMap;
declare function getType(value: any): keyof GameTypeMap;
declare function isType<T extends keyof GameTypeMap>(value: any, type: T): value is GameTypeMap[T];

interface AptClient {
	classID: "aptClientLib";
	addRepo(repositoryAddress: string, port?: number): string | null;
	checkUpgrade(filePath: string): boolean | string | null;
	delRepo(repositoryAddress: string): string | null;
	install(package: string, installPath?: string): true | string | null;
	search(package: string): string | null;
	show(repositoryAddress: string): string | null;
	update(): string | false;
}

interface BlockChain {
	classID: "blockchainLib";
	amountMined(coinName: string): number | string | null;
	coinPrice(coinName: string): number | string | null;
	createWallet(user: string, password: string): Wallet | string | null;
	deleteCoin(coinName: string, user: string, password: string): true | string | null;
	getCoin(coinName: string, user: string, password: string): Coin | string | null;
	getCoinName(user: string, password: string): string | null;
	loginWallet(user: string, password: string): Wallet | string | null;
	showHistory(coinName: string): Record<number, [number, string]> | string | null;
}

interface Coin {
	classID: "coin";
	createSubWallet(walletID: string, pin: string, subwalletUser: string, subwalletPassword: string): string | true | null;
	getAddress(): string;
	getCycleMining(): number | string;
	getMinedCoins(): number | string;
	getReward(): number | string;
	getSubwallet(subwalletUser: string): SubWallet | string | null;
	getSubwallets(): Array<SubWallet> | string;
	resetPassword(newPassword: string): true | string;
	setAddress(address: string): true | string | null;
	setCycleMining(rateHours: number): true | string | null;
	setReward(coinAmount: number): true | string | null;
	transaction(subwalletFrom: string, subwalletTo: string, amount: number): true | string | null;
}

interface Crypto {
	classID: "cryptoLib";
	aircrack(path: string): string | null;
	aireplay(bssid: string, essid: string, maxAcks?: number): string | null;
	airmon(option: "start" | "stop", device: netDevice): boolean | string;
	decipher(hash: string): string | null;
	decrypt(filePath: string, password: string): true | string | null;
	encrypt(filePath: string, password: string): true | string | null;
	isEncrypted(filePath: string): boolean | string | null;
	smtpUserList(ip: string, port: number): Array<string> | string | null;
}

interface CtfEvent {
	classID: "ctfEvent";
	getCreatorName(): string;
	getDescription(): string;
	getMailContent(): string;
	getTemplate(): string;
	playerSuccess(): boolean;
}

interface DebugLibrary {
	classID: "debugLibrary";
	applyPatch(path: string): string | null;
	payload<T extends string | undefined>(memZone: string, filePath?: T): string | null | (T extends string ? [Partial<Computer>, Partial<File>, MetaLib] : [Partial<Computer>]);
}

interface MetaLib {
	classID: "MetaLib";
	libName: string;
	version: string;
	debugTools(user: string, password: string): string | DebugLibrary | null;
	isPatched(getDate?: boolean): boolean | string | null;
	overflow(memoryAddress: string, unsecZone: string, optArgs?: string): Shell | Computer | File | string | boolean | null;
}

interface MetaMail {
	classID: "MetaMail";
	delete(mailId: string): true | string | null;
	fetch(): Array<string> | string;
	read(mailId: string): string | null;
	send(emailAddress: string, subject: string, message: string): string | true | null;
}

interface Metaxploit {
	classID: "MetaxploitLib";
	load(path: string): MetaLib | null;
	netUse(ip: string, port: number): NetSession | null;
	rshellClient(ip: string, port: number, processName?: string): true | string;
	rshellServer(): Array<Shell> | string;
	scan(metaLib: MetaLib): Array<string> | null;
	scanAddresS(metaLib: MetaLib, memoryAddress: string): string | null;
	sniffer(saveEncSource?: boolean): string | null;
}

interface NetSession {
	classID: "NetSession";
	dumpLib(): MetaLib;
	floodConnection(): null;
	getNumConnGateway(): number;
	getNumPortforward(): number;
	getNumUsers(): number;
	isAnyActiveUser(): boolean;
	isRootActiveUser(): boolean;
}

interface Port {
	classID: "port";
	port_number: number;
	isClosed: () => boolean;
	getLanIp: () => string;
}

interface Router {
	classID: "router";
	bssidName: string;
	essidName: string;
	kernelVersion: string;
	localIp: string;
	publicIp: string;
	devicePorts(ip: string): Array<Port> | string | null;
	devicesLanIp(): Array<string>;
	firewallRules(): Array<string>;
	pingPort(portNumber: number): Port | null;
	portInfo(port: Port): string | null;
	usedPorts(): Array<Port>;
}

interface Service {
	classID: "service";
	installService(): true | string;
	startService(): true | string;
	stopService(): true | string;
}

interface SmartAppliance {
	classID: "SmartAppliance";
	model(): string;
	overrideSettings(power: number, temperature: number): true | string | null;
	setAlarm(enable: boolean): true | string | null;
}

interface SubWallet {
	classID: "subwallet";
	walletUsername(): string;
	checkPassword(password: string): true | string;
	delete(): boolean | string;
	getBalance(): number | string;
	getInfo(): string;
	getUser(): string;
	lastTransaction(): [string, number, 0 | 1, string] | false | string;
	mining(): true | string;
	setInfo(info: string): true | string;

}

interface TrafficNet {
	classID: "TrafficNet";
	cameraLinkSystem(): true | string;
	getCredentialsInfo(): string;
	locateVehicle(licensePlate: string, password: string): true | string | null;
}

interface Wallet {
	classID: "wallet";
	buyCoin(coinName: string, coinAmount: number, unitPrice: number, subwalletUser: string): true | string;
	cancelPendingTrade(coinName: string): string | null;
	getBalance(coinName: string): number | string | null;
	getGlobalOffers(coinName: string): string | Record<string, [string, number, number]> | null;
	getPendingTrade(coinName: string): string | Record<string, [string, number, number]> | null;
	getPin(): string;
	listCoins(): Array<string> | string;
	listGlobalCoins(): Array<string> | string;
	resetPassword(newPassword: string): true | string | null;
	sellCoin(coinName: string, coinAmount: number, unitPrice: number, subwalletUser: string): true | string;
	showNodes(coinName: string): string | number | null;
}

interface BaseFile {
	classID: "ftpFile" | "file";
	name: string | null;
	group: string;
	owner: string | null;
	permissions: string | null;
	size: string | null;
	copy: (destFolder?: string, newName?: string) => string | boolean | null;
	delete: () => string;
	has_permission: (perms?: string) => string | null;
	isBinary: () => boolean | null;
	isFolder: () => boolean | null;
	isSymlink: () => boolean | null;
	move: (destFolder: string, newName?: string) => string | boolean | null;
	path: (symLinkOriginalPath?: boolean) => string;
	rename: (name: string) => string | boolean;
}

interface BaseComputer<FileType extends File | FtpFile> {
	classID: "ftpComputer" | "computer";
	getName: () => string;
	createFolder: (path: string, folderName?: string) => string | boolean;
	file: (path: string) => FileType | null;
}

interface FtpFile extends BaseFile {
	classID: "ftpFile";
	parent: FtpFile | null;
	getFiles: () => Array<FtpFile> | null;
	getFolders: () => Array<FtpFile> | null;
}

interface File extends BaseFile {
	classID: "file";
	parent: File | null;
	allow_import: boolean;
	getFiles: () => Array<File> | null;
	getFolders: () => Array<File> | null;
	chmod: (perms: string, recursive?: boolean) => string;
	getContent: () => string | null;
	setContent: (content: string) => string | boolean | null;
	setGroup: (group: string, recursive?: boolean) => string | null;
	setOwner: (owner: string, recursive?: boolean) => string | null;
	symlink: (path: string, newName?: string) => string | boolean | null;
}

interface FtpComputer extends BaseComputer<FtpFile> {
	classID: "ftpComputer",
}

type netDevice = "wlan0" | "eth0";
interface Computer extends BaseComputer<File> {
	classID: "computer";
	localIp: string;
	publicIp: string;
	activeNetCard: () => string;
	changePassword: (username: string, password: string) => boolean | string | null;
	closeProgram: (pid: number) => boolean | string | null;
	connectEthernet: (netDevice: netDevice, address: string, gateway: string) => string | null;
	connectWifi: (netDevice: netDevice, bssid: string, essid: string, password: string) => boolean | string | null;
	createGroup: (username: string, group: string) => boolean | string | null;
	createUser: (username: string, password: string) => boolean | string | null;
	deleteGroup: (username: string, group: string) => boolean | string | null;
	deleteUser: (username: string, removeHome?: boolean) => boolean | string | null;
	getPorts: () => Array<Port>;
	groups: (username: string) => string | null;
	isNetworkActive: () => boolean;
	networkDevices: () => string;
	networkGateway: () => string;
	reboot: (safeMode?: boolean) => boolean | string | null;
	showProcs: () => string;
	touch: (destFolder: string, fileName: string) => boolean | string;
	wifiNetworks: (netDevice: netDevice) => Array<string> | null;
}

interface FtpShell {
	classID: "ftpShell";
	hostComputer: FtpComputer;
	scp: Shell["scp"];
}

interface Shell {
	classID: "shell";
	hostComputer: Computer;
	build: (sourcePath: string, binaryPath: string, allowImport?: boolean) => string;
	connectService: (ip: string, port: number, user: string, password: string, service?: "ssh" | "ftp") => Shell | FtpShell | string | null;
	launch: (program: string, params?: string) => string | boolean;
	ping: (ip: string) => string | boolean;
	scp: (file: string, folder: string, remoteShell: Shell, isUpload?: boolean) => boolean | string | null;
	startTerminal: () => null;
}

/**
 * Make all properties in T optional
 */
type Partial<T> = {
	[P in keyof T]?: T[P];
};

/**
 * Make all properties in T required
 */
type Required<T> = {
	[P in keyof T]-?: T[P];
};

/**
 * Make all properties in T readonly
 */
type Readonly<T> = {
	readonly [P in keyof T]: T[P];
};

/**
 * From T, pick a set of properties whose keys are in the union K
 */
type Pick<T, K extends keyof T> = {
	[P in K]: T[P];
};

/**
 * Construct a type with a set of properties K of type T
 */
type Record<K extends keyof any, T> = {
	[P in K]: T;
};

/**
 * Exclude from T those types that are assignable to U
 */
type Exclude<T, U> = T extends U ? never : T;

/**
 * Extract from T those types that are assignable to U
 */
type Extract<T, U> = T extends U ? T : never;

/**
 * Construct a type with the properties of T except for those in type K.
 */
type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;

/**
 * Exclude null and undefined from T
 */
type NonNullable<T> = T & {};

/**
 * Obtain the parameters of a function type in a tuple
 */
type Parameters<T extends (...args: any) => any> = T extends (...args: infer P) => any ? P : never;

/**
 * Obtain the parameters of a constructor function type in a tuple
 */
type ConstructorParameters<T extends abstract new (...args: any) => any> = T extends abstract new (...args: infer P) => any ? P : never;

/**
 * Obtain the return type of a function type
 */
type ReturnType<T extends (...args: any) => any> = T extends (...args: any) => infer R ? R : any;