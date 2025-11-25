import type { Meta, StoryObj } from "@storybook/react";

import { Breadcrumbs } from "@/components/Page";

import "@/css/index.css";

const meta = {
  title: "Page/Breadcrumbs",
  component: Breadcrumbs,
  tags: ["autodocs"],
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const showBreadcrumbs: Story = {
  args: {
    currentPage: "/produkte/hardware",
    onClickAction: (value) => {
      console.log(value);
    },
  },
};
