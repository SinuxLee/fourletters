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
    _label: null,
    _anima: null,
    _count: 0
  },

  // LIFE-CYCLE CALLBACKS:

  onLoad () {
    this._label = this.getComponent(cc.Label)
    this._anima = this.getComponent(cc.Animation)
  },

  start () {
    // this.startCount(20);
    // this.active = false;
  },
  addCount (count) {
    if (this.active) {
      this._count += count
    }
  },
  startCount (count) {
    this._count = count
    this._label.string = count
    this._anima.play('countdown')
    this.active = true
    cc.log('#startCount')
  },
  stopCount () {
    this._anima.stop()
    this.active = false
    cc.log('#stopCount')
  },
  getCount () {
    return this._count
  },
  countend () {
    this._count--
    if (this._count < 0) {
      this.stopCount()
      $.gameInfo.dead($.deadType.TIME_UP)
    } else {
      this._label.string = this._count
    }
  }

  // update (dt) {},
})
