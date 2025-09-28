cc.Class({
  extends: cc.Component,

  properties: {},

  start () {
    const ftime = 0.4 + Math.random() * 0.2
    const ntime = 0.2 + Math.random() * 0.2
    const sHor = cc.scaleTo(ftime, 1.1, 0.8)
    const srHor = cc.scaleTo(ntime, 0.8, 1.2)
    this.node.runAction(cc.sequence(sHor, srHor).repeatForever())
  },
  stop () {
    this.stopAllActions()
  }
})
