// Learn cc.Class:
//  - [Chinese] http://www.cocos.com/docs/creator/scripting/class.html
//  - [English] http://www.cocos2d-x.org/docs/editors_and_tools/creator-chapters/scripting/class/index.html
// Learn Attribute:
//  - [Chinese] http://www.cocos.com/docs/creator/scripting/reference/attributes.html
//  - [English] http://www.cocos2d-x.org/docs/editors_and_tools/creator-chapters/scripting/reference/attributes/index.html
// Learn life-cycle callbacks:
//  - [Chinese] http://www.cocos.com/docs/creator/scripting/life-cycle-callbacks.html
//  - [English] http://www.cocos2d-x.org/docs/editors_and_tools/creator-chapters/scripting/life-cycle-callbacks/index.html

const WaveInfo = require('WaveInfo')

cc.Class({
  start (gameInfo, previewList) {
    this.gameInfo = gameInfo
    this.countTime = 10
    this.addCountWhenWin = 3

    this.LevelType = 0

    this.currentIndex = 0
    this.lastWaveTime = $.getTime()

    this.previewList = null
    if (previewList) {
      this.previewList = previewList
    } else {
      this.previewList = []
    }
    this.levelWords = []
    this.levelWordIndexList = []

    this.levelList = []
    this.historyList = []

    this.maxWaveCount = gameInfo.getWordsMaxCount()
    for (let i = 0; i < this.maxWaveCount; i++) {
      this.levelWordIndexList.push(i)
    }
    this.currentWave = null
    this.waveList = []

    this.lastRight = false
    this.score = 0
    this.setScore(0)
    return this
  },

  createWave () {
    let idx = 0
    let val = 0
    if (this.previewList.length > 0) {
      val = this.previewList.shift()
    } else {
      idx = Math.floor(Math.random() * this.levelWordIndexList.length)
      val = this.levelWordIndexList[idx]
    }
    const word = this.gameInfo.getWordByIdx(val)
    const waveInfo = new WaveInfo(word)
    this.currentIndex = val
    this.levelList.push(val)
    this.levelWordIndexList.splice(idx, 1)
    this.waveList.push(waveInfo)
    this.currentWave = waveInfo
    return waveInfo
  },

  getWords () {
    if (this.currentWave) {
      return this.currentWave.word
    } else {
      this.createWave()
      return this.currentWave.word
    }
  },
  setScore (score) {
    this.score = score
    this.gameInfo.emit($.events.SCORE_UPDATE, this.score)
  },
  chkWin (word) {
    if (this.currentWave) {
      const time = $.getTime()
      const currentTime = ((time - this.lastWaveTime) / 1000).toFixed(1)
      const right = this.currentWave.isRight(word)
      let score = this.score
      this.historyList.push([currentTime, word, this.currentWave.word, right])
      if (right) {
        score += 1
        if (this.lastRight) {
          score += 1
        }
      }
      this.setScore(score)
      this.lastRight = right
      return right
    }
    return true
  }

  // update (dt) {},
})
