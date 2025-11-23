import type { Meta, StoryObj } from "@storybook/react";

import { Tree } from "@/components/Page";

import "@/css/index.css";

const meta = {
  title: "Page/Tree",
  component: Tree,
  tags: ["autodocs"],
} satisfies Meta<typeof Tree>;

export default meta;
type Story = StoryObj<typeof meta>;

export const showTree: Story = {
  args: {
    pages: [
      "/",
      "/produkte",
      "/produkte/software",
      "/produkte/hardware",
      "/ueber-uns",
      "/ueber-uns/team",
    ],
    currentPage: "/",
    onClickAction: (value) => {
      console.log(value);
    },
  },
};
