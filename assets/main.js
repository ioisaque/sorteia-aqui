function setCookie(cname, cvalue, secs = 31536000) {
	var d = new Date();
	d.setTime(d.getTime() + secs * 1000);
	var expires = "expires=" + d.toUTCString();
	cvalue = cvalue === true ? 1 : cvalue;
	cvalue = cvalue === false ? 0 : cvalue;
	document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}

function getCookie(name) {
	var nameEQ = name + "=";
	var ca = document.cookie.split(';');
	for (var i = 0; i < ca.length; i++) {
		var c = ca[i];
		while (c.charAt(0) == ' ') {
			c = c.substring(1);
		}
		if (c.indexOf(nameEQ) === 0) {
			var encodedValue = c.substring(nameEQ.length, c.length);
			var decodedValue = decodeURIComponent(encodedValue.replace(/%2F/g, '/').replace(/%3A/g, ':'));
			return decodedValue.replace(/%2523/g, '#');
		}
	}
	return null;
}

function randomNumber(min, max) {
	return parseInt(Math.random() * (max - min) + min).toString().padStart(getCookie("SORTEIA_MAX").toString().length, "0");
}

function sortear() {
	let counter = 0;
	const interval = setInterval(() => {
		$('.main-area h1').text(randomNumber(getCookie("SORTEIA_MIN"), getCookie("SORTEIA_MAX")));
		counter += 100;
		if (counter >= parseInt(getCookie("SORTEIA_SECS")) * 1000) {
			clearInterval(interval);
		}
	}, 100);
}


$(function () {
	if (!getCookie("SORTEIA_MIN"))
		setCookie("SORTEIA_MIN", 1)
	if (!getCookie("SORTEIA_MAX"))
		setCookie("SORTEIA_MAX", 10)
	if (!getCookie("SORTEIA_SECS"))
		setCookie("SORTEIA_SECS", 1)


	$("input[name='min']").val(getCookie("SORTEIA_MIN"));
	$("input[name='max']").val(getCookie("SORTEIA_MAX"));
	$("input[name='secs']").val(getCookie("SORTEIA_SECS"));

	$('.toggleMenu').click(function () {
		const isOpen = $('.menu').hasClass('d-none');

		$('.menu').toggleClass('d-none');
		$('.toggleMenu').text(isOpen ? 'X' : '#');
	});

	$("input[name='min']").on("keyup paste change", function () {
		setCookie("SORTEIA_MIN", $(this).val());
	});
	$("input[name='max']").on("keyup paste change", function () {
		setCookie("SORTEIA_MAX", $(this).val());
	});
	$("input[name='secs']").on("keyup paste change", function () {
		setCookie("SORTEIA_SECS", $(this).val());
	});
});
