cc.Class({
  extends: cc.Component,

  properties: {
    lines: {
      default: [],
      type: cc.Node,
      displayName: '连线'
    },
    _linesMap: null
  },

  start () {
    this._linesMap = {}
    for (let i = 0; i < this.lines.length; i++) {
      this._linesMap[this.lines[i].name] = i
    }
    this.reset()
  },

  reset () {
    for (let i = 0; i < this.lines.length; i++) {
      const anima = this.lines[i].getComponent(cc.Animation)
      anima.setCurrentTime(0, 'showline')
      this.lines[i].active = false
    }
  },

  show (from, to) {
    const name = this.fix(from, to)
    const line = this.lines[this._linesMap[name]]
    const anima = line.getComponent(cc.Animation)
    line.active = true
    anima.play('showline')
  },

  fix (from, to) {
    const tmp = from
    if (to < from) {
      from = to
      to = tmp
    }
    return `${from}_${to}`
  }
})
