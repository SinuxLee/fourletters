cc.Class({
  extends: cc.Component,

  properties: {
    _label: null,
    _anima: null,
    _count: 0
  },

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
