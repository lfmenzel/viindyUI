import type { Meta, StoryObj } from "@storybook/react";

import { ImageList } from "@/components/Page";

import "@/css/index.css";

const meta = {
  title: "Page/ImageList",
  component: ImageList,
  tags: ["autodocs"],
} satisfies Meta<typeof ImageList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const showImageList: Story = {
  args: {
    values: [
      "https://www.viind.com/wp-content/uploads/2023/02/0-_-viind-Logo.svg",
      "https://www.viind.com/wp-content/webp-express/webp-images/uploads/2023/05/Group-7244-1.png.webp",
      "https://www.viind.com/wp-content/webp-express/webp-images/uploads/2023/05/Group-7251.png.webp",
    ],
    label: "Images",
  },
};
