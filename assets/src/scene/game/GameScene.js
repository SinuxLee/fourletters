const GameInfo = require('GameInfo')
const DeadType = require('DeadType')
const EventType = require('EventType')
const Competition = require('Competition')
const GameOver = require('GameOver')

cc.Class({
  extends: cc.Component,

  properties: {
    startView: {
      default: null,
      type: cc.Node
    },
    competitionView: Competition,
    gameoverView: GameOver
  },

  start () {
    $.gameInfo.on($.events.GAME_OVER, evt => {
      this.showGameOver()
    })
  },

  onLoad () {
    this.resetCount = 10
    window.$ = require('Utils')
    window.print = console.log
    const apiClsName = $.getApiCls()
    const apiCls = require(apiClsName)
    window.api = new apiCls()
    api.init()

    $.deadType = DeadType
    $.events = EventType
    $.gameInfo = new GameInfo()
  },
  startTourist () {
    this.startView.active = false
    this.gameoverView.node.active = false
    this.competitionView.node.active = true
  },
  startGame () {
    // api.showNearRank();
    this.startView.active = false
    this.competitionView.node.active = true
    this.gameoverView.node.active = false
  },
  showGameOver () {
    this.startView.active = false
    this.competitionView.node.active = false
    this.gameoverView.node.active = true
  },
  resetScore () {
    this.resetCount--
    if (this.resetCount < 0) {
      print('重置分数')
      $.gameInfo.setBestScore(0, true).then(res => {
        print('success')
      }, err => {
        print('fail', err)
      })
    }
  },
  share () {
    api.share()
  }
})
