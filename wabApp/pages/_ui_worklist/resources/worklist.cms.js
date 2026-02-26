/**
 * Worklist CMS 사용
 * --------------------------------------
 **/

document.addEventListener("DOMContentLoaded", function () {
	createCopyButtons()
	loadHtmlSource()
})

function createCopyButtons() {
	// .rdate가 있는 행의 파일명만 배열로 만듦
	var completedFileNames = []
	var rows = document.querySelectorAll("tr")
	for (var i = 0; i < rows.length; i++) {
		var rdateCell = rows[i].querySelector(".rdate")
		var pubLink = rows[i].querySelector("td.pub a[href]")
		var rdateText = rdateCell ? rdateCell.textContent.trim() : ""
		// 날짜 형식(10.01, 10.1, 10/1, 10/01)만 허용, N/A/null/공백 등은 제외
		var isValidDate = /^(\d{1,2}[./]\d{1,2})$/.test(rdateText)
		if (rdateCell && isValidDate && pubLink) {
			var fileName = pubLink.getAttribute("href").split("/").pop()
			completedFileNames.push(fileName)
		}
	}

	var pubCells = document.querySelectorAll("td.pub")
	for (var i = 0; i < pubCells.length; i++) {
		var pubCell = pubCells[i]
		var directLink = pubCell.querySelector("a[href]")

		// .pub > a 링크가 있으면 파일 존재 여부 확인 후 처리
		if (directLink && !pubCell.querySelector("details")) {
			var linkHref = directLink.getAttribute("href")
			var linkText = directLink.textContent || directLink.innerText
			var fileName = linkHref.split("/").pop()

			var exists = completedFileNames.indexOf(fileName) !== -1
			if (exists) {
				// 파일이 존재하면 details 구조 생성
				createDetailsStructure(pubCell, directLink, linkHref, linkText)
				// details 생성 후 copy 버튼 추가
				setTimeout(
					function (cell) {
						addCopyButtonToCell(cell)
					},
					50,
					pubCell,
				)
			} else {
				// 파일이 없으면 링크 제거하고 텍스트만 남김
				var textNode = document.createTextNode(linkText)
				pubCell.replaceChild(textNode, directLink)
			}
		} else {
			// 기존 로직: 이미 details가 있거나 링크가 없는 경우
			addCopyButtonToCell(pubCell)
		}
	}
}

function addCopyButtonToCell(pubCell) {
	var guideWrap = pubCell.querySelector(".guideWrap")

	if (guideWrap && !pubCell.querySelector(".copy_btn")) {
		// Copy 버튼 생성
		var copyBtn = document.createElement("button")
		copyBtn.className = "copy_btn"
		copyBtn.textContent = "Copy"
		copyBtn.type = "button"

		// 클릭 이벤트 추가
		copyBtn.addEventListener("click", function (event) {
			copyToClipboard(event.target)
		})

		// textarea 클릭 시 전체 선택 기능 추가
		if (guideWrap.tagName.toLowerCase() === "textarea") {
			guideWrap.addEventListener("click", function () {
				this.select()
			})
		}

		// summary a 링크에 클릭 이벤트 추가
		var summaryLink = pubCell.querySelector("summary a")
		if (summaryLink) {
			summaryLink.addEventListener("click", function (event) {
				event.preventDefault()
				// 같은 tr 내 .css 셀의 값을 읽어옴
				var tr = pubCell.closest("tr")
				var cssCell = tr ? tr.querySelector("td.css") : null
				var selector = cssCell ? cssCell.textContent.trim() : ""
				openPopup(this.getAttribute("href"), selector)
			})
		}

		// pubCell의 첫 번째 자식으로 추가
		pubCell.insertBefore(copyBtn, pubCell.firstChild)
	}
}

// 완료일(.rdate)이 있는 행의 파일명만 동적으로 배열에 저장
var completedFileNames = []
document.addEventListener("DOMContentLoaded", function () {
	var rows = document.querySelectorAll("tr")
	for (var i = 0; i < rows.length; i++) {
		var rdateCell = rows[i].querySelector(".rdate")
		var pubLink = rows[i].querySelector("td.pub a[href]")
		var rdateText = rdateCell ? rdateCell.textContent.trim() : ""
		var isValidDate = /^(\d{1,2}[./]\d{1,2})$/.test(rdateText)
		if (rdateCell && isValidDate && pubLink) {
			var fileName = pubLink.getAttribute("href").split("/").pop()
			completedFileNames.push(fileName)
		}
	}
})

function checkFileExists(url, callback, cell, link, href, text) {
	// URL에서 파일명 추출
	var fileName = url.split("/").pop()
	var exists = completedFileNames.indexOf(fileName) !== -1
	callback(exists, cell, link, href, text)
}

function createDetailsStructure(pubCell, directLink, linkHref, linkText) {
	// details 구조 생성
	var details = document.createElement("details")
	var summary = document.createElement("summary")
	var summaryLink = document.createElement("a")
	var textarea = document.createElement("textarea")

	// summary 링크 설정
	summaryLink.setAttribute("href", linkHref)
	summaryLink.setAttribute("target", "_blank")
	summaryLink.textContent = linkText

	// textarea 설정
	textarea.className = "guideWrap"
	textarea.setAttribute("readonly", "readonly")
	textarea.textContent = "로딩 중..."

	// 구조 조립
	summary.appendChild(summaryLink)
	details.appendChild(summary)
	details.appendChild(textarea)

	// 기존 링크를 details로 교체
	pubCell.replaceChild(details, directLink)
}

function openPopup(url, selector) {
	if (url) {
		var width = 360
		var height = 600

		// 화면 중앙 위치 계산 (더 안정적인 방법)
		var screenLeft = window.screenLeft !== undefined ? window.screenLeft : window.screenX
		var screenTop = window.screenTop !== undefined ? window.screenTop : window.screenY
		var screenWidth = window.innerWidth
			? window.innerWidth
			: document.documentElement.clientWidth
				? document.documentElement.clientWidth
				: screen.width
		var screenHeight = window.innerHeight
			? window.innerHeight
			: document.documentElement.clientHeight
				? document.documentElement.clientHeight
				: screen.height

		var left = screenLeft + screenWidth / 2 - width / 2
		var top = screenTop + screenHeight / 2 - height / 2

		var windowFeatures =
			"width=" +
			width +
			",height=" +
			height +
			",left=" +
			left +
			",top=" +
			top +
			",scrollbars=yes,resizable=yes,location=yes,menubar=no,toolbar=no,status=no"

		// HTML 파일의 내용을 가져와서 meta charset 및 CSS 추가
		Promise.all([
			fetch(url),
			fetch("/css/cms.quasar.css").catch(function () {
				return {
					text: function () {
						return Promise.resolve("")
					},
				}
			}),
			fetch("/css/cms.index.min.css").catch(function () {
				return {
					text: function () {
						return Promise.resolve("")
					},
				}
			}),
		])
			.then(function (responses) {
				return Promise.all([responses[0].text(), responses[1].text(), responses[2].text()])
			})
			.then(function (contents) {
				var htmlContent = contents[0]
				var cmsIndexCss = contents[1]
				var cmsQuasarCss = contents[2]

				// meta charset이 없으면 추가
				if (htmlContent.indexOf("charset") === -1) {
					// <head> 태그가 있는 경우
					if (htmlContent.indexOf("<head") !== -1) {
						htmlContent = htmlContent.replace(/<head[^>]*>/i, '$&\n\t<meta charset="utf-8" />')
					} else {
						// <head> 태그가 없는 경우, HTML 맨 앞에 추가
						htmlContent = '<head>\n\t<meta charset="utf-8" />\n</head>\n' + htmlContent
					}
				}

				// CSS를 인라인 스타일로 삽입
				var cssBlock =
					"<style>\n/* CMS Index CSS */\n" +
					cmsIndexCss +
					"\n\n/* CMS Quasar CSS */\n" +
					cmsQuasarCss +
					"\n</style>\n"

				// <head> 태그가 있는 경우 그 안에 삽입
				if (htmlContent.indexOf("</head>") !== -1) {
					htmlContent = htmlContent.replace(/<\/head>/i, cssBlock + "$&")
				} else {
					// <head> 태그가 없는 경우 HTML 맨 앞에 삽입
					htmlContent = "<head>\n" + cssBlock + "</head>\n" + htmlContent
				}

				// <body> 태그가 없는 경우 감싸기
				htmlContent =
					'<body class="uiux-body" style="padding:4rem 2rem; margin:0">\n' +
					htmlContent +
					"\n</body>"

				// .css selector가 있을 때만 래핑, 없으면 그대로
				if (selector && selector.length > 0) {
					htmlContent = htmlContent.replace(
						/(<body[^>]*>)([\s\S]*)(<\/body>)/i,
						function (match, p1, p2, p3) {
							// 이미 최상위에 해당 클래스가 있으면 중복 감싸지 않음
							var firstClass = selector.split(">")[0].trim().replace(/^\./, "")
							var re = new RegExp("class=[\"\\']" + firstClass + "[\"\\']")
							if (re.test(p2)) return match
							// 셀렉터 파싱 및 래핑
							var classes = selector
								.split(">")
								.map(function (s) {
									return s.trim().replace(/^\./, "")
								})
								.filter(Boolean)
							var wrapped = p2.trim()
							for (var i = classes.length - 1; i >= 0; i--) {
								wrapped = '<div class="' + classes[i] + '">\n' + wrapped + "\n</div>"
							}
							return p1 + "\n" + wrapped + "\n" + p3
						},
					)
				}

				// 새 창 열기
				var popup = window.open("", "preview", windowFeatures)
				if (popup) {
					popup.document.open()
					popup.document.write(htmlContent)
					popup.document.close()
					popup.focus()
				}
			})
			.catch(function (error) {
				console.error("HTML 파일 로드 실패:", error)
				// 오류 시 기본 방식으로 팝업 열기
				window.open(url, "preview", windowFeatures)
			})
	}
}

function copyToClipboard(button) {
	try {
		var pubCell = button.closest("td.pub")
		var guideWrap = pubCell.querySelector(".guideWrap")

		if (guideWrap) {
			var textToCopy = guideWrap.value || guideWrap.textContent || guideWrap.innerText

			// 최신 브라우저의 Clipboard API 사용
			if (navigator.clipboard && navigator.clipboard.writeText) {
				navigator.clipboard
					.writeText(textToCopy)
					.then(function () {
						showCopyFeedback(button, "Copyed~!")
					})
					.catch(function (err) {
						// fallback 방법 시도
						fallbackCopyMethod(textToCopy, button)
					})
			} else {
				// fallback 방법
				fallbackCopyMethod(textToCopy, button)
			}
		}
	} catch (error) {
		showCopyFeedback(button, "복사 실패")
		console.error("Copy failed:", error)
	}
}

function fallbackCopyMethod(text, button) {
	try {
		// 임시 textarea 생성
		var tempTextarea = document.createElement("textarea")
		tempTextarea.value = text
		tempTextarea.style.position = "fixed"
		tempTextarea.style.left = "-9999px"
		tempTextarea.style.top = "-9999px"
		document.body.appendChild(tempTextarea)

		// 텍스트 선택 및 복사
		tempTextarea.focus()
		tempTextarea.select()
		tempTextarea.setSelectionRange(0, 99999) // 모바일 지원

		var successful = document.execCommand("copy")
		document.body.removeChild(tempTextarea)

		if (successful) {
			showCopyFeedback(button, "Copyed~!")
		} else {
			showCopyFeedback(button, "복사 실패")
		}
	} catch (err) {
		showCopyFeedback(button, "복사 실패")
		console.error("Fallback copy failed:", err)
	}
}

function showCopyFeedback(button, message) {
	var originalText = button.textContent
	button.textContent = message
	button.style.backgroundColor = message === "Copyed~!" ? "#6db8eb" : "#dc3545"
	button.style.borderColor = "#6db8eb"
	button.style.color = "white"
	setTimeout(function () {
		button.textContent = originalText
		button.style.backgroundColor = ""
		button.style.borderColor = ""
		button.style.color = ""
	}, 600)
}

function loadHtmlSource() {
	var codeElements = document.querySelectorAll(".guideWrap")

	for (var i = 0; i < codeElements.length; i++) {
		var codeElement = codeElements[i]
		var pubCell = codeElement.closest("td.pub")
		var summaryLink = pubCell.querySelector("summary a")

		if (summaryLink) {
			var hrefValue = summaryLink.getAttribute("href")
			if (hrefValue && hrefValue.indexOf("/public/html/CMS/") === 0) {
				loadSingleHtmlSource(codeElement, hrefValue)
			}
		}
	}
}

function loadSingleHtmlSource(codeElement, hrefValue) {
	try {
		// public 디렉토리는 루트 경로에서 제공됨
		var relativePath = hrefValue.replace("/public/", "/")

		fetch(relativePath)
			.then(function (response) {
				if (response.ok) {
					return response.text()
				} else {
					throw new Error("파일을 불러올 수 없습니다: " + hrefValue)
				}
			})
			.then(function (htmlContent) {
				// HTML 소스를 이스케이프하여 표시
				if (codeElement.tagName.toLowerCase() === "textarea") {
					codeElement.value = htmlContent
				} else {
					codeElement.textContent = htmlContent
				}
			})
			.catch(function (error) {
				var errorMsg = "오류 발생: " + error.message
				if (codeElement.tagName.toLowerCase() === "textarea") {
					codeElement.value = errorMsg
				} else {
					codeElement.textContent = errorMsg
				}
			})
	} catch (error) {
		var errorMsg = "오류 발생: " + error.message
		if (codeElement.tagName.toLowerCase() === "textarea") {
			codeElement.value = errorMsg
		} else {
			codeElement.textContent = errorMsg
		}
	}
}
