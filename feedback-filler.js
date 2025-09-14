const aceNodes = document.querySelectorAll(".ace");

const markChecked = (index) => {
    if (aceNodes[index]) aceNodes[index].checked = true;
};

[...Array(25)].forEach((_, i) => markChecked(2 + i * 5));
[...Array(3)].forEach((_, i) => markChecked(125 + i * 2));

const commentBox = document.querySelector("#FeedbackRating_Comments");
if (commentBox) commentBox.value = "okay";
