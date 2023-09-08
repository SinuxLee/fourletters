const CompetitionLines = require('CompetitionLines')
const InButtonList = require('InButtonList')
const CountDownView = require('CountDownView')

cc.Class({
  extends: cc.Component,

  properties: {
    buttons: {
      default: [],
      type: cc.Node
    },
    linesContainer: CompetitionLines,
    inButtonList: InButtonList,
    outButtonList: InButtonList,
    countDownView: CountDownView,
    // _btnRects : [],
    _btnPositions: [],
    _links: [],
    _distanceSQ: 0
  },

  onLoad () {
    this._distanceSQ = 75 * 75
  },

  start () {
    for (let i = 0; i < this.buttons.length; i++) {
      // var box = this.buttons[i].getBoundingBox();
      // this._btnRects.push(box);
      this._btnPositions.push(this.buttons[i].position)
    }
    this.initTouch()
    this.reset()
  },
  reset () {
    $.gameInfo.start()
    this.countDownView.reset($.gameInfo.levelInfo.countTime)
    this.restart(true)
  },
  newWord () {
    $.gameInfo.levelInfo.createWave()
    this.restart(true)
  },
  restart (right) {
    this.linesContainer.reset()
    this.inButtonList.hideAll()
    if (!right) {
      this.inButtonList.grayAll()
    }
    this._links.length = 0
    for (let i = 0; i < this.buttons.length; i++) {
      const anima = this.buttons[i].getComponent('cc.Animation')
      anima.stop('showline')
      anima.setCurrentTime(0, 'showline')
    }
    this.setWords()
  },
  initTouch () {
    let touchIdx = -1
    const this_ = this
    this.node.parent.on(cc.Node.EventType.TOUCH_START, (evt) => {
      if (this._links.length == 4) return
      const location = evt.getLocation()
      const pos = this_.node.convertToNodeSpaceAR(location)
      const idx = this_.testIdx(pos)
      // print("location", location);
      // print("node.convertToNodeSpace", pos);
      // print("convertToNodeSpaceAR.start", this_.node.convertToNodeSpaceAR(location), idx);
      if (idx > -1) {
        // this._links.length = 0;
        touchIdx = idx
        if (this._links.indexOf(idx) == -1) {
          this._links.push(idx)
          this_.touchTo(this._links)
        }
        // cc.log(pos, this_.testIdx(pos));
      }
    })
    this.node.parent.on(cc.Node.EventType.TOUCH_MOVE, (evt) => {
      if (touchIdx == -1) return
      const pos = this.node.convertToNodeSpaceAR(evt.getLocation())
      const idx = this_.testIdx(pos)
      if (idx > -1 && this._links.indexOf(idx) == -1) {
        this._links.push(idx)
        this_.touchTo(this._links)
      }
    })
    this.node.parent.on(cc.Node.EventType.TOUCH_END, (evt) => {
      touchIdx = -1
      if (this._links.length == 4) {
        this.chkComplete()
      }
    })
    this.node.parent.on(cc.Node.EventType.TOUCH_CANCEL, (evt) => {
      touchIdx = -1
      if (this._links.length == 4) {
        this.chkComplete()
      }
    })
  },
  getRandomIndexList (list) {
    const num = Math.floor(Math.random() * 4)
    if (list.indexOf(num) == -1) {
      list.push(num)
    }
    if (list.length == 4) return list
    else return this.getRandomIndexList(list)
  },
  setWords () {
    const word = $.gameInfo.levelInfo.getWords()
    const idxList = []
    this.getRandomIndexList(idxList)
    for (let i = 0; i < idxList.length; i++) {
      this.outButtonList.show(idxList[i], word[i])
    }
  },
  chkComplete () {
    // this._links.length = 0;
    const word = this.outButtonList.getWords(this._links)
    let right = false
    if ($.gameInfo.levelInfo.chkWin(word)) {
      $.gameInfo.levelInfo.createWave()
      right = true
      this.countDownView.addCount($.gameInfo.levelInfo.addCountWhenWin)
    }
    this.restart(right)
  },
  touchTo (links) {
    // cc.log("#touchTo", links);
    if (links.length > 0) {
      const from = links[Math.max(0, links.length - 2)]
      const to = links[links.length - 1]
      const btn = this.buttons[to]
      const btnAnima = btn.getComponent(cc.Animation)
      if (from != to) {
        this.linesContainer.show(from, to)
      }
      this.inButtonList.show(links.length - 1, this.outButtonList.getWord(to))
      btnAnima.play('showline')
    }
  },
  testIdx (pos) {
    for (let i = 0; i < this._btnPositions.length; i++) {
      if ($.edpDistanceSQ(this._btnPositions[i], pos) < this._distanceSQ) {
        // print("testIdx", this._btnPositions[i], pos);
        return i
      }
    }
    return -1
  }

  // update (dt) {},
})
