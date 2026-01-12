var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  // layout: false to disable layout for this page
  res.render('index', { title: 'Express'});
});

module.exports = router;
