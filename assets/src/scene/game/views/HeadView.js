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
    // foo: {
    //     // ATTRIBUTES:
    //     default: null,        // The default value will be used only when the component attaching
    //                           // to a node for the first time
    //     type: cc.SpriteFrame, // optional, default is typeof default
    //     serializable: true,   // optional, default is true
    // },
    // bar: {
    //     get () {
    //         return this._bar;
    //     },
    //     set (value) {
    //         this._bar = value;
    //     }
    // },
  },

  // LIFE-CYCLE CALLBACKS:

  onLoad () {
    this.tex = new cc.Texture2D()
    this.renderSpriteFrame = new cc.SpriteFrame()
    this.sprite = this.node.getComponent(cc.Sprite)
    this.sharedCanvas = api.getSharedCanvas()
  },

  start () {
    const enable = $.isWeChat()
    this.active = enable
    if (enable) {
      if (this.sharedCanvas) {
        this.sharedCanvas.width = this.node.width
        this.sharedCanvas.height = this.node.height
      }
      api.showHead()
    }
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

  // update (dt) {},
})
