import { createWidget, widget, align, updateStatusBarTitle } from "@zos/ui";
import { log as Logger, px } from "@zos/utils";
import { back } from "@zos/router";
import {
  DEFAULT_COLOR,
  DEFAULT_COLOR_TRANSPARENT,
} from "../../utils/config/constants";
import { DEVICE_WIDTH } from "../../utils/config/device";
import VisLog from "@silver-zepp/vis-log";
const vis = new VisLog("index.js");

const logger = Logger.getLogger("ZeppSpace");
const { messageBuilder } = getApp()._options.globalData;

let title = "";
let url = "";

Page({
  state: {},
  onInit(params) {
    const data = JSON.parse(params);
    if (data["name"] == undefined) {
      back();
      return;
    }
    title = data["name"];
  },
  build() {
    updateStatusBarTitle(title + " (Loading)");
    this.fetchData();
  },

  fetchData() {
    messageBuilder
      .request({
        method: "GET_TODOS",
        name: title,
      })
      .then((data) => {
        const statusSuccess = data["success"];
        if (!statusSuccess) {
          return;
        }

        const todos = data["result"];

        let yPos = 70;

        for (key in todos) {
          createWidget(widget.TEXT, {
            x: 0,
            y: px(yPos),
            w: px(DEVICE_WIDTH),
            h: px(50),
            align_h: align.CENTER_H,
            align_v: align.CENTER_V,
            text_size: px(32),
            color: 0xffffff,
            text: todos[key]["title"],
          });

          const due = todos[key]["due"];

          if (due !== "") {
            const dueObject = new Date(due);

            let dueString = "";

            if (dueObject.getHours() === 0 && dueObject.getMinutes() === 0) {
              dueString = dueObject.toLocaleDateString("de-DE");
            } else {
              dueString = dueObject.toLocaleString("de-DE");
            }

            yPos += 50;
            createWidget(widget.TEXT, {
              x: 0,
              y: px(yPos),
              w: px(DEVICE_WIDTH),
              h: px(50),
              align_h: align.CENTER_H,
              align_v: align.CENTER_V,
              text_size: px(24),
              color: 0xffffff,
              text: "Due: " + dueString,
            });
          }

          yPos += 50;
        }

        updateStatusBarTitle(title);
      });
  },

  convertTime(timestamp) {
    var a = new Date(timestamp * 1000);
    var today = new Date();
    var yesterday = new Date(Date.now() - 86400000);
    var months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    var year = a.getFullYear();
    var month = months[a.getMonth()];
    var date = a.getDate();
    var hour = a.getHours() < 10 ? "0" + a.getHours() : a.getHours();
    var min = a.getMinutes() < 10 ? "0" + a.getMinutes() : a.getMinutes();
    if (a.setHours(0, 0, 0, 0) == today.setHours(0, 0, 0, 0))
      return hour + ":" + min;
    else if (a.setHours(0, 0, 0, 0) == yesterday.setHours(0, 0, 0, 0))
      return "Yesterday, " + hour + ":" + min;
    else if (year == today.getFullYear()) return date + " " + month;
    else return date + " " + month + " " + year;
  },
});
