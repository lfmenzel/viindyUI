import type { Meta, StoryObj } from "@storybook/react";

import { FieldList } from "@/components/Page";

import "@/css/index.css";

const meta = {
  title: "Page/FieldList",
  component: FieldList,
  tags: ["autodocs"],
} satisfies Meta<typeof FieldList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const showFieldList: Story = {
  args: {
    values: ["Marketing", "Spaß", "Mehr"],
    label: "Keywords",
  },
};
