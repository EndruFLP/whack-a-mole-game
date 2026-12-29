import { PLAYCORE_VERSION } from '@playcore';
import { PlayCoreText } from '@playcore/playCore.Text';
import type { Application } from 'pixi.js';
import { TEXT_STYLE } from './utils/textStyles';

export class GameScreen {
	private app: Application;
	private testLabel: PlayCoreText;

	constructor(app: Application) {
		this.app = app;

		this.testLabel = new PlayCoreText({
			ref: this.app.stage,
			text: `playCore ${PLAYCORE_VERSION}`,
			style: TEXT_STYLE.standardTxt,
		});
		this.layout();
		this.app.renderer.on('resize', () => this.layout());
	}
	private layout() {
		this.testLabel.position.set(this.app.screen.width / 2, this.app.screen.height / 2);
	}
}
