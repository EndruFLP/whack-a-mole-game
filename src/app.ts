import { PlayCoreText } from '@playcore/playCore.Text';
import './style.css';
import { createApp, PLAYCORE_VERSION } from '@playcore';

async function main() {
	const app = await createApp({
		background: '#5edd5e',
	});

	const label = new PlayCoreText({
		ref: app.stage,
		text: `playCore ${PLAYCORE_VERSION}`,
		style: {
			fontFamily: 'Arial, sans-serif',
			fontSize: 36,
			fill: 0xffffff,
			fontWeight: 'bold',
		},
	});

	label.position.set(app.screen.width / 2, app.screen.height / 2);

	app.renderer.on('resize', () => {
		label.position.set(app.screen.width / 2, app.screen.height / 2);
	});
}

main().catch((error) => {
	console.error(error);
});

