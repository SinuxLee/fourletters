cc.Class({
  ctor () {

  },
  init () {

  },
  share (obj) {
    print('未有分享功能')
  },
  shareSuccess () {
    print('share success')
  },
  shareFail () {
    print('share fail')
  },
  showNearRank (key) {
    print('显示就近排行')
  },
  showAllRank () {
    print('显示所有排行')
  },
  showHead () {
    print('显示头像')
  },
  getSharedCanvas () {
    return null
  },
  setUserData (datalist) {
    return new Promise((solve, reject) => {
      solve()
    })
  }
})
