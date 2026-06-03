import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import * as OverviewControls from 'resource:///org/gnome/shell/ui/overviewControls.js';
import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';

const ControlsState = OverviewControls.ControlsState;

export default class NoSwipeOverview extends Extension {
    enable() {
        const proto = OverviewControls.ControlsManager.prototype;

        this._origGestureBegin = proto.gestureBegin;
        this._origGestureEnd = proto.gestureEnd;

        const origGestureEnd = proto.gestureEnd;

        proto.gestureBegin = function (tracker) {
            const baseDistance = global.screen_height;
            const progress = this._stateAdjustment.value;
            const points = [
                ControlsState.HIDDEN,
                ControlsState.WINDOW_PICKER,
            ];

            const transition = this._stateAdjustment.get_transition('value');
            const cancelProgress = transition
                ? transition.get_interval().peek_final_value()
                : Math.round(progress);
            const clampedProgress = Math.min(progress, ControlsState.WINDOW_PICKER);
            const clampedCancel = Math.min(cancelProgress, ControlsState.WINDOW_PICKER);

            this._stateAdjustment.remove_transition('value');
            this._stateAdjustment.value = clampedProgress;
            tracker.confirmSwipe(baseDistance, points, clampedProgress, clampedCancel);
            this.prepareToEnterOverview();
            this._stateAdjustment.gestureInProgress = true;
        };

        proto.gestureEnd = function (target, duration, onComplete) {
            if (target === ControlsState.APP_GRID)
                target = ControlsState.WINDOW_PICKER;
            origGestureEnd.call(this, target, duration, onComplete);
        };
    }

    disable() {
        const proto = OverviewControls.ControlsManager.prototype;
        proto.gestureBegin = this._origGestureBegin;
        proto.gestureEnd = this._origGestureEnd;
    }
}
