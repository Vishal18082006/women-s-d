$(document).ready(function () {

  var envelope = $("#envelope");
  var btnOpen = $("#open");
  var btnReset = $("#reset");

  envelope.click(function () {
    openEnvelope();
  });

  btnOpen.click(function () {
    openEnvelope();
  });

  btnReset.click(function () {
    closeEnvelope();
  });

  function openEnvelope() {
    envelope.removeClass("close").addClass("open");
  }

  function closeEnvelope() {
    envelope.removeClass("open").addClass("close");
  }

});