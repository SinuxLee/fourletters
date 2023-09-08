// Learn cc.Class:
//  - [Chinese] http://www.cocos.com/docs/creator/scripting/class.html
//  - [English] http://www.cocos2d-x.org/docs/editors_and_tools/creator-chapters/scripting/class/index.html
// Learn Attribute:
//  - [Chinese] http://www.cocos.com/docs/creator/scripting/reference/attributes.html
//  - [English] http://www.cocos2d-x.org/docs/editors_and_tools/creator-chapters/scripting/reference/attributes/index.html
// Learn life-cycle callbacks:
//  - [Chinese] http://www.cocos.com/docs/creator/scripting/life-cycle-callbacks.html
//  - [English] http://www.cocos2d-x.org/docs/editors_and_tools/creator-chapters/scripting/life-cycle-callbacks/index.html

const InlineButton = require('InlineButton')

cc.Class({
  extends: cc.Component,

  properties: {
    buttons: [InlineButton],
    bglist: [cc.Animation]
  },

  // LIFE-CYCLE CALLBACKS:

  // onLoad () {},

  start () {
    for (let i = 0; i < this.buttons.length; i++) {
      this.buttons[i].index = i
    }
  },

  stopAll () {
    for (let i = 0; i < this.buttons.length; i++) {
      this.buttons[i].stop()
    }
  },
  hideAll () {
    this.stopAll()
    for (let i = 0; i < this.buttons.length; i++) {
      this.buttons[i].hide()
    }
  },
  showAll () {
    this.stopAll()
    for (let i = 0; i < this.buttons.length; i++) {
      this.buttons[i].show()
    }
  },
  grayAll () {
    for (let i = 0; i < this.buttons.length; i++) {
      this.buttons[i].gray()
    }
  },
  show (idx, str) {
    return new Promise((accept, reject) => {
      if (this.buttons[idx]) {
        this.buttons[idx].setString(str)
        this.buttons[idx].show()
        this.buttons[idx].callback = accept
      } else {
        reject()
      }
    })
  },
  getWords (idxList) {
    let str = ''
    for (let i = 0; i < idxList.length; i++) {
      str += this.buttons[idxList[i]].getString()
    }
    return str
  },
  getWord (idx) {
    return this.buttons[idx].getString()
  }

  // update (dt) {},
})
