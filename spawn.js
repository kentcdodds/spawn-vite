import { spawn } from 'child_process';

const sidecarProcess = spawn('npx', ['vite'], {
	stdio: ['ignore', 'inherit', 'inherit'],
});

sidecarProcess.on('exit', (code, signal) => {
	console.log(`Process exited with code ${code} and signal ${signal}`);
});
