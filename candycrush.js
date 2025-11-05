$(document).ready(function () {
    const candyTypes = ["red", "orange", "yellow", "multicolor"];
    const boardSize = 4;
    const boardHeight = 3;
    const $gameBoard = $("#game-board");

    function createBoard() {
        $gameBoard.empty();
        $gameBoard.css({
            display: "grid",
            "grid-template-columns": `repeat(${boardSize}, 1fr)`,
            "grid-gap": "1px",
            width: "fit-content",
            margin: "0 auto",
        });

        for (let i = 0; i < boardSize * boardHeight; i++) {
            const randomType =
                candyTypes[Math.floor(Math.random() * candyTypes.length)];
            const $candy = $("<div>", {
                class: `candy ${randomType}`,
                css: {
                    "background-image": `url('${randomType}_candy.png')`,
                },
            });
            $gameBoard.append($candy);
        }
    }

    createBoard();

    $gameBoard.on("click", ".candy", function () {
        $(this).addClass("hidden");
    });

    $("#reset-btn").on("click", function () {
        $(".candy").removeClass("hidden");
        createBoard();
    });
});
