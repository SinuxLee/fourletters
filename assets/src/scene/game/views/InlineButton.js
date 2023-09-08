// Learn cc.Class:
//  - [Chinese] http://www.cocos.com/docs/creator/scripting/class.html
//  - [English] http://www.cocos2d-x.org/docs/editors_and_tools/creator-chapters/scripting/class/index.html
// Learn Attribute:
//  - [Chinese] http://www.cocos.com/docs/creator/scripting/reference/attributes.html
//  - [English] http://www.cocos2d-x.org/docs/editors_and_tools/creator-chapters/scripting/reference/attributes/index.html
// Learn life-cycle callbacks:
//  - [Chinese] http://www.cocos.com/docs/creator/scripting/life-cycle-callbacks.html
//  - [English] http://www.cocos2d-x.org/docs/editors_and_tools/creator-chapters/scripting/life-cycle-callbacks/index.html

cc.Class({
  extends: cc.Component,

  properties: {
    label: cc.Label
  },

  // LIFE-CYCLE CALLBACKS:

  // onLoad () {},
  ctor () {
    this.callback = null
    this.cbTarget = null
    this.index = -1
  },

  onLoad () {
    this._anima = this.getComponent('cc.Animation')
    this._currentAnima = null
  },

  setString (str) {
    this.label.string = str
  },
  getString () {
    return this.label.string
  },

  onEnable () {
    // print("#onEnable");
    this._anima.on('finished', this.onFinished, this)
  },
  onDisable () {
    // print("#onDisable");
    this._anima.off('finished', this.onFinished, this)
  },
  onDestroy () {
    this.callback = null
    this.cbTarget = null
  },
  onFinished (evt) {
    if (this.callback) {
      this.callback.call(this.cbTarget, this)
      this.callback = null
    }
  },

  show () {
    this.callback = null
    // this._anima.setCurrentTime(0, "tinttogray");
    this._currentAnima = 'showword'
    this._anima.playAdditive('showword')
  },
  gray () {
    this.callback = null
    // this._anima.playAdditive("tinttogray");
  },
  hide () {
    this.callback = null
    this._currentAnima = 'hideword'
    this._anima.play('hideword')
  },
  stop () {
    this.callback = null
    this._anima.stop(this._currentAnima)
  }

  // update (dt) {},
})
