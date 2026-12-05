import { queryOptions } from "@tanstack/react-query";

import { getMenu } from "./menu.functions";

export const menuQueryOptions = queryOptions({
  queryKey: ["menu"],
  queryFn: () => getMenu(),
});
