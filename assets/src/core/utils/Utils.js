module.exports = {
  setItem: function (key, val) {
    if (this.isWeChat()) {
      wx.setStorage({
        key,
        data: val
      })
    } else {
      cc.sys.localStorage.setItem(key, val)
    }
  },
  getItem: function (key) {
    return new Promise((solve, reject) => {
      if (this.isWeChat()) {
        wx.getStorage({
          key,
          success: function (res) {
            res.errMsg === 'getStorage:ok' ? solve(res.data) : reject()
          },
          fail: reject
        })
      } else {
        const val = cc.sys.localStorage.getItem(key)
        solve(val)
      }
    })
  },
  getTime: function () {
    return new Date().getTime()
  },
  edpDistanceSQ (dest, src) {
    const x = dest.x - src.x
    const y = dest.y - src.y
    return x * x + y * y
  },
  getApiCls () {
    	let apiName = 'BaseApi'
    	if (this.isWeChat()) {
    		apiName = 'WXApi'
    	}
    	return apiName
  },
  isWeChat () {
    return !!window && !!window.wx
  }
}
