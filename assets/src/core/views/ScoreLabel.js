cc.Class({
  extends: cc.Component,

  properties: {
    _label: null
  },

  start () {
    this._label = this.getComponent(cc.Label)
    $.gameInfo.on($.events.SCORE_UPDATE, this.onScoreUpdated, this)
  },

  onScoreUpdated (evt) {
    // this._label.string = evt.detail.toString()
  },

  onDestroy () {
    $.gameInfo.off($.events.SCORE_UPDATE, this.onScoreUpdated, this)
  }

})
