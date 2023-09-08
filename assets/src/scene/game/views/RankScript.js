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
    nodePos: cc.Node
  },

  onLoad () {
    this.tex = new cc.Texture2D()
    this.renderSpriteFrame = new cc.SpriteFrame()
    this.sprite = this.node.getComponent(cc.Sprite)

    this.sharedCanvas = api.getSharedCanvas()
  },

  // LIFE-CYCLE CALLBACKS:

  // onLoad () {},

  start () {

  },
  onEnable () {
    if (this.sharedCanvas) {
      this.sharedCanvas.width = this.node.width
      this.sharedCanvas.height = this.node.height
    }

    api.showNearRank($.gameInfo.getCurrentKey())
  },

  update (dt) {
    if (!$.isWeChat()) return
    this.tex.initWithElement(this.sharedCanvas)
    this.tex.handleLoadedTexture()
    if (this.tex.width != 0 && this.tex.height != 0) {
      this.renderSpriteFrame.setTexture(this.tex)
      this.sprite.spriteFrame = this.renderSpriteFrame
    }
  }
})
