function isValidTitle(title) {
    return typeof title === 'string'
        && title.trim().length > 0
        && title.trim().length <= 120;
}

function isValidDescription(description) {
    return typeof description === 'string'
        && description.length <= 1000;
}

module.exports = {
    isValidTitle,
    isValidDescription
};
