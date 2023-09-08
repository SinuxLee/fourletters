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
    prefab: cc.Prefab,
    _content: cc.Node,
    _itemlist: []
  },

  // LIFE-CYCLE CALLBACKS:

  // onLoad () {},

  addInfo (idx, info) {
    const item = cc.instantiate(this.prefab)
    const history = item.getComponent('HistoryItem')
    item.parent = this._content
    history.setInfo(idx, info)
    this._itemlist.push(item)
    this.resizeContent()
  },

  clean () {
    for (let i = 0; i < this._itemlist.length; i++) {
      this._itemlist[i].parent = null
      this._itemlist[i].destroy()
    }
    this._itemlist.length = 0
  },

  resizeContent () {
    this._content.height = this._itemlist.length * 100 + 20
  },

  onLoad () {
    const scrollView = this.getComponent(cc.ScrollView)
    this._content = scrollView.content
  }

  // update (dt) {},
})
