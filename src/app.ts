import './style.css';
import { createApp } from '@playcore';
import { GameScreen } from './GameScreen';
async function main() {
	const app = await createApp({
		background: '#5edd5e',
	});
	new GameScreen(app);
}
main().catch((error) => {
	console.error(error);
});

