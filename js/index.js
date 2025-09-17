$(function () {
  let stop;
  $(start);

  function start() {
    stop = setInterval(function () {
      $(".panel p").removeClass("on");
      $(".panel").animate({ "margin-left": "-100%" }, function () {
        $(".panel li:first-child").appendTo(".panel");
        $(".panel").css({ "margin-left": "0px" });
        $(".panel p").addClass("on");
      });
    }, 2000);
  }

  $(".next").on("click", function () {
    clearInterval(stop);
    $(".panel p").removeClass("on");
    $(".panel").animate({ "margin-left": "-100%" }, function () {
      $(".panel li:first-child").appendTo(".panel");
      $(".panel").css({ "margin-left": "0px" });
      $(".panel").css({ "margin-left": "0px" });
      $(".panel p").addClass("on");
    });
    $(start);
  });

  $(".back").on("click", function () {
    clearInterval(stop);
    $(".panel p").removeClass("on");
    $(".panel li:last-child").prependTo(".panel");
    $(".panel").css({ "margin-left": "-100%" });
    $(".panel").animate({ "margin-left": "0px" });
    $(".panel").css({ "margin-left": "0px" });
    $(".panel p").addClass("on");
    $(start);
  });
});
