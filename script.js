let tableHtmlForPrint = "";

document.getElementById("btn-gen").onclick = function () {
  let text = document.getElementById("students").value.trim();
  let rows = Number(document.getElementById("rows").value);
  let seats = Number(document.getElementById("seats").value);
  let desks = Number(document.getElementById("desks").value);

  let students = [];
  let lines = text.split("\n");

  for (let i = 0; i < lines.length; i++) {
    let data = lines[i].trim().split(/\s+/);
    if (data.length >= 4) {
      students.push({
        name: data[0],
        vision: data[1].toLowerCase(),
        gender: data[2].toLowerCase(),
        enemy: data[3],
      });
    }
  }

  let badVision = [];
  let goodVision = [];

  for (let i = 0; i < students.length; i++) {
    if (students[i].vision === "да") {
      badVision.push(students[i]);
    } else {
      goodVision.push(students[i]);
    }
  }

  let ok = false;
  let tries = 0;
  let sorted = [];

  while (!ok && tries < 500) {
    tries++;
    for (let i = badVision.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      let temp = badVision[i];
      badVision[i] = badVision[j];
      badVision[j] = temp;
    }
    for (let i = goodVision.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      let temp = goodVision[i];
      goodVision[i] = goodVision[j];
      goodVision[j] = temp;
    }
    sorted = badVision.concat(goodVision);

    ok = true;
    let idx = 0;

    for (let p = 0; p < desks; p++) {
      for (let r = 0; r < rows; r++) {
        let onDesk = [];
        for (let m = 0; m < seats; m++) {
          if (idx < sorted.length) {
            onDesk.push(sorted[idx]);
            idx++;
          }
        }
        for (let a = 0; a < onDesk.length; a++) {
          for (let b = 0; b < onDesk.length; b++) {
            if (
              onDesk[a].enemy !== "нет" &&
              onDesk[a].enemy === onDesk[b].name
            ) {
              ok = false;
            }
          }
        }
      }
    }
  }

  let html = "<thead><tr><th>Парта</th>";
  let printHtml = "<thead><tr><th>Парта</th>";

  for (let r = 0; r < rows; r++) {
    html += "<th>Ряд " + (r + 1) + "</th>";
    printHtml += "<th>Ряд " + (r + 1) + "</th>";
  }
  html += "</tr></thead><tbody>";
  printHtml += "</tr></thead><tbody>";

  let index = 0;
  for (let p = 0; p < desks; p++) {
    html += "<tr><td class='parta-col'>Парта " + (p + 1) + "</td>";
    printHtml += "<tr><td class='parta-col'>Парта " + (p + 1) + "</td>";

    for (let r = 0; r < rows; r++) {
      html += "<td>";
      let cellNames = [];

      for (let m = 0; m < seats; m++) {
        if (index < sorted.length) {
          let st = sorted[index];
          html +=
            "<span class='student-tag " +
            st.gender +
            "'>" +
            st.name +
            "</span>";
          cellNames.push(st.name);
          index++;
        } else {
          html += "<span class='student-tag'>Пусто</span>";
          cellNames.push("Пусто");
        }
      }
      html += "</td>";
      printHtml += "<td>" + cellNames.join(" / ") + "</td>";
    }
    html += "</tr>";
    printHtml += "</tr>";
  }
  html += "</tbody>";
  printHtml += "</tbody>";

  tableHtmlForPrint = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<title>Рассадка класса для печати</title>
<style>
    body { font-family: Arial, sans-serif; padding: 20px; }
    .board { border: 2px solid #000; text-align: center; padding: 10px; font-weight: bold; font-size: 18px; letter-spacing: 3px; margin-bottom: 15px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 2px solid #000; padding: 12px; text-align: center; font-size: 16px; }
    th { background-color: #f0f0f0; }
    .parta-col { font-weight: bold; width: 110px; }
</style>
</head>
<body onload="window.print()">
    <div class="board">ДОСКА</div>
    <table>${printHtml}</table>
</body>
</html>`;

  document.getElementById("seating-table").innerHTML = html;
  document.getElementById("result-box").style.display = "block";
};

document.getElementById("btn-download").onclick = function () {
  let blob = new Blob([tableHtmlForPrint], {
    type: "text/html;charset=utf-8;",
  });
  let link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "Рассадка_для_печати.html";
  link.click();
};
