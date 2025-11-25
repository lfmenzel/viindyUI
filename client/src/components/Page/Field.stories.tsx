import type { Meta, StoryObj } from "@storybook/react";

import { Field } from "@/components/Page";

import "@/css/index.css";

const meta = {
  title: "Page/Field",
  component: Field,
  tags: ["autodocs"],
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const showField: Story = {
  args: {
    value: "Summary",
    label: "Summary",
  },
};
