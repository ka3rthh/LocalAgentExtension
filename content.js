// content.js

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    if (request.action === "getPageInfo") {

        sendResponse({
            title: document.title,
            url: window.location.href,
            domain: window.location.hostname
        });

    }

    return true;

});