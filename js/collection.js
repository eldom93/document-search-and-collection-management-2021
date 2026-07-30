$(document).ready(function () {
    $('[data-toggle=offcanvas]').click(function () {
        $('.row-offcanvas').toggleClass('active');
    });
    $('.coll-icon-btn').click(function (e) {
        e.preventDefault();
        $('.search-icon-btn').css('background', 'rgba(51, 122, 183, 0.09)');
        $('.search-icon').css('color', '#1D3BDD');
        $('.coll-icon-btn').css('background', '#1D3BDD');
        $('.coll-icon').css('color', '#ffffff');
        $('.coll-panel').show();
        $('.search-panel').hide();
    });
    $('.search-icon-btn').click(function (e) {
        e.preventDefault();
        $('.coll-icon-btn').css('background', 'rgba(51, 122, 183, 0.09)');
        $('.coll-icon').css('color', '#1D3BDD');
        $('.search-icon-btn').css('background', '#1D3BDD');
        $('.search-icon').css('color', '#ffffff');
        $('.coll-panel').hide();
        $('.search-panel').show();
    });
    $(".tab").click(function () {
        $(".tab").removeClass("active-item");
        // $(".tab").addClass("active"); // instead of this do the below 
        $(this).addClass("active-item");   
    });
});