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
    idxLabel: cc.Label,
    answerLabel: cc.Label,
    timeLabel: cc.Label,
    rightIcon: cc.Node
  },

  // LIFE-CYCLE CALLBACKS:

  // onLoad () {},

  setInfo (idx, info) {
    this.idxLabel.string = (parseInt(idx) + 1).toString()
    this.answerLabel.string = info[1]
    this.timeLabel.string = info[0]
    this.rightIcon.active = info[3]
  },

  start () {

  }

  // update (dt) {},
})
