import { MessageBuilder } from "../shared/message-side";
import { host } from "../utils/config/config";

const messageBuilder = new MessageBuilder();

async function fetchList(ctx) {
  try {
    const res = await fetch({
      url: `${host}/api`,
      method: "GET",
    });
    const resBody =
      typeof res.body === "string" ? JSON.parse(res.body) : res.body;

    ctx.response({
      data: { success: true, result: resBody },
    });
  } catch (error) {
    ctx.response({
      data: { success: false, result: {} },
    });
  }
}

async function fetchTodos(name, ctx) {
  try {
    const res = await fetch({
      url: `${host}/api/${name}`,
      method: "GET",
    });
    const resBody =
      typeof res.body === "string" ? JSON.parse(res.body) : res.body;

    ctx.response({
      data: { success: true, result: resBody },
    });
  } catch (error) {
    ctx.response({
      data: { success: false, result: {} },
    });
  }
}

AppSideService({
  onInit() {
    messageBuilder.listen(() => {});

    messageBuilder.on("request", (ctx) => {
      const jsonRpc = messageBuilder.buf2Json(ctx.request.payload);
      if (jsonRpc.method === "GET_LIST") {
        return fetchList(ctx);
      } else if (jsonRpc.method === "GET_TODOS") {
        return fetchTodos(jsonRpc.name, ctx);
      }
    });
  },

  onRun() {},

  onDestroy() {},
});
