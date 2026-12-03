/*! Simple Revision Control - 2.3.0
 * http://iworks.pl/en/plugins/simple-revision-control/
 * Copyright (c) 2026
 * Licensed GPL-3.0 */
jQuery(document).ready(function ($) {
  $("#simple_revision_control_admin_index .delete").on("click", function (e) {
    var $spinner = $(".spinner", $(this).parent());
    var $button = $(this);
    var data;
    e.preventDefault();
    $spinner.addClass("is-active");
    $button.attr("disabled", "disabled");
    data = {
      action: "simple_revision_control_delete_revisions",
      posttype: $button.data("posttype"),
      _wpnonce: $button.data("nonce"),
    };
    $.post(ajaxurl, data, function (response) {
      if (response.success) {
        $("td", $button.closest("tr")).html("&mdash;");
        return false;
      }
      $button
        .parent()
        .html(
          '<div class="notice notice-error"><p>' + response.data + "</p></div>",
        );
    });

    return false;
  });
  /**
   * show/hide after load
   */
  $("#simple_revision_control_admin_index input[type=radio]:checked").each(
    function () {
      if ("custom" !== $(this).val()) {
        $(this).closest("tr").next().hide();
      }
    },
  );
  $("#simple_revision_control_admin_index input[type=radio]").on(
    "change",
    function () {
      if ($(this).is(":checked")) {
        if ("custom" !== $(this).val()) {
          $(this).closest("tr").next().hide();
        } else {
          $(this).closest("tr").next().show();
        }
      }
    },
  );
});

jQuery(document).ready(function ($) {
  /**
   * Respect WP_POST_REVISIONS: while the toggle is on, the plugin ignores
   * the per-post-type settings, so disable them. The checkbox carries the
   * constant's nature in data-limit: a number disables "Mode" and "number
   * of revisions" (core uses that value); "false" disables everything
   * (mode, number and age) since revisions are off site-wide.
   */
  function respectDisablesInputs() {
    var $respect = $("#simple_revision_control_respect_wp_post_revisions");
    if (!$respect.length || undefined === $respect.data("limit")) {
      return;
    }
    var limit = String($respect.data("limit"));
    var disableAll = "false" === limit;
    var apply = function () {
      var disabled = $respect.is(":checked");
      $('input[type="radio"][name$="_mode"]').each(function () {
        $(this).prop("disabled", disabled);
        $(this).closest("tr").toggleClass("respect-disabled-row", disabled);
        var $numberRow = $(this).closest("tr").next();
        $numberRow.find('input[type="number"]').prop("disabled", disabled);
        $numberRow.toggleClass("respect-disabled-row", disabled);
        if (disableAll) {
          $numberRow.next().find("select").prop("disabled", disabled);
          $numberRow.next().toggleClass("respect-disabled-row", disabled);
        }
      });
    };
    apply();
    $respect.on("change", apply);
  }
  respectDisablesInputs();
});

