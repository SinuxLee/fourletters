// Learn cc.Class:
//  - [Chinese] http://www.cocos.com/docs/creator/scripting/class.html
//  - [English] http://www.cocos2d-x.org/docs/editors_and_tools/creator-chapters/scripting/class/index.html
// Learn Attribute:
//  - [Chinese] http://www.cocos.com/docs/creator/scripting/reference/attributes.html
//  - [English] http://www.cocos2d-x.org/docs/editors_and_tools/creator-chapters/scripting/reference/attributes/index.html
// Learn life-cycle callbacks:
//  - [Chinese] http://www.cocos.com/docs/creator/scripting/life-cycle-callbacks.html
//  - [English] http://www.cocos2d-x.org/docs/editors_and_tools/creator-chapters/scripting/life-cycle-callbacks/index.html

const InButtonList = require('InButtonList')
const ItemViewController = require('ItemViewController')

cc.Class({
  extends: cc.Component,

  properties: {
    inButtonList: InButtonList,
    bestScore: cc.Label,
    currentScore: cc.Label,
    itemView: ItemViewController,
    gameOverNode: cc.Node
  },

  // LIFE-CYCLE CALLBACKS:

  // onLoad () {},

  onEnable () {
    if ($.gameInfo.levelInfo) {
      const word = $.gameInfo.levelInfo.getWords()
      for (let i = 0; i < word.length; i++) {
        this.inButtonList.show(i, word[i])
      }
      this.inButtonList.showAll()
      // this.inButtonList.show(0, word[0]).then( btn => {
      //     this.inButtonList.show(1, word[1]).then( btn => {
      //         this.inButtonList.show(2, word[2]).then( btn => {
      //             this.inButtonList.show(3, word[3]);
      //         } );
      //     } );
      // } );
      this.currentScore.string = $.gameInfo.levelInfo.score

      // print("#--------- 历史信息 --------------");
      // var historyList = $.gameInfo.levelInfo.historyList;
      // for(var i = 0; i < historyList.length; i++) {
      //     print("#historyList", historyList[i]);
      //     this.itemView.addInfo(i, historyList[i]);
      // }
    }
    this.bestScore.string = $.gameInfo.getBestScore()
  },

  showHistory () {
    this.gameOverNode.active = true
    print('#--------- 历史信息 --------------')
    const historyList = $.gameInfo.levelInfo.historyList
    this.itemView.clean()
    for (let i = 0; i < historyList.length; i++) {
      print('#historyList', historyList[i])
      this.itemView.addInfo(i, historyList[i])
    }
  },
  hideHistory () {
    this.gameOverNode.active = false
  }

  // update (dt) {},
})
