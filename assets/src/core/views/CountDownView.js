// Learn cc.Class:
//  - [Chinese] http://docs.cocos.com/creator/manual/zh/scripting/class.html
//  - [English] http://www.cocos2d-x.org/docs/creator/en/scripting/class.html
// Learn Attribute:
//  - [Chinese] http://docs.cocos.com/creator/manual/zh/scripting/reference/attributes.html
//  - [English] http://www.cocos2d-x.org/docs/creator/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - [Chinese] http://docs.cocos.com/creator/manual/zh/scripting/life-cycle-callbacks.html
//  - [English] http://www.cocos2d-x.org/docs/creator/en/scripting/life-cycle-callbacks.html

cc.Class({
  extends: cc.Component,

  properties: {
    _maxCount: 0,
    _currentCount: 0,
    _sprite: null,
    _isCounting: false
  },

  // LIFE-CYCLE CALLBACKS:

  // onLoad () {},

  start () {
    this._sprite = this.getComponent(cc.Sprite)
  },
  reset (maxCount) {
    this._maxCount = maxCount
    this._isCounting = maxCount > 0
    this._currentCount = maxCount
  },
  addCount (count) {
    this._currentCount += count
    this._currentCount = Math.max(0, Math.min(this._maxCount, this._currentCount))
  },
  update (dt) {
    if (!this._isCounting || this._maxCount == 0) return
    this._currentCount -= dt

    this._sprite.fillRange = Math.max(0, Math.min(1, this._currentCount / this._maxCount))
    if (this._currentCount < 0) {
      this._isCounting = false
      $.gameInfo.dead($.deadType.TIME_UP)
    }
  }
})
