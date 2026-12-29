import { DisplayLayout } from '@playcore/display/DisplayLayout';
import { PlayCoreText } from '@playcore/playCore.Text';
import type { Application } from 'pixi.js';
import { TEXT_STYLE } from './utils/textStyles';

export class GameScreen extends DisplayLayout {
	private testLabel: PlayCoreText;

	constructor(app: Application) {
		super(app);

		this.testLabel = new PlayCoreText({
			ref: this,
			text: 'layout',
			style: TEXT_STYLE.standardTxt,
		});

		this.setLayout();
	}

	protected onResizeDesktop() {
		this.testLabel.text = 'Desktop';
		this.testLabel.position.set(this.app.screen.width / 2, this.app.screen.height / 2);
	}

	protected onResizePortrait() {
		this.testLabel.text = 'Portrait';
		this.testLabel.position.set(this.app.screen.width / 2, this.app.screen.height / 2);
	}

	protected onResizeMobileLandscape() {
		this.testLabel.text = 'Mobile desktop';
		this.testLabel.position.set(this.app.screen.width / 2, this.app.screen.height / 2);
	}

	protected onResizeMobilePortrait() {
		this.testLabel.text = 'Mobile portrait';
		this.testLabel.position.set(this.app.screen.width / 2, this.app.screen.height / 2);
	}
}
