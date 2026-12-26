import type { Meta, StoryObj, ReactRenderer } from "@storybook/react-vite";
import type { PartialStoryFn } from "storybook/internal/types";

import { Table, TableBody, TableCell, TableHeader, TableHeaderCell, TableRow } from "../table";

import { Button, buttonVariants } from "./Button";
import { Loader } from "../loader";
import { HrefButton } from "./HrefButton";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: {
        type: "select",
      },
      options: ["contained", "light", "outlined", "text", "ghost"],
    },
    size: {
      control: {
        type: "select",
      },
      options: ["small", "medium", "large"],
    },
    color: {
      control: {
        type: "select",
      },
      options: ["yellow", "gray", "red", "orange", "green", "blue"],
    },
  },
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <div className="p-4">
        <Story />
      </div>
    ),
  ] as ((story: PartialStoryFn<ReactRenderer, any>) => React.JSX.Element)[],
} satisfies Meta<typeof Button>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    variant: "contained",
    size: "medium",
    color: "yellow",
    children: "My button",
    loading: undefined,
    disabled: false,
    withRipple: false,
  },
};

const variants = ["contained", "light", "outlined", "text", "ghost"] as const;
const colors = [
  "yellow",
  "yellow-alpha",
  "gray",
  "gray-alpha",
  "red",
  "orange",
  "green",
  "blue",
] as const;

export const Context = () => {
  return (
    <div>
      <h3 className="sb-h3">Sizes</h3>
      <div className="flex items-center gap-2">
        <Button size="small">small</Button>
        <Button size="medium">medium</Button>
        <Button size="large">large</Button>
      </div>
      <h3 className="sb-h3">Variants</h3>
      <div className="flex gap-2">
        <Button variant="contained">solid</Button>
        <Button variant="light">light</Button>
        <Button variant="outlined">outlined</Button>
        <Button variant="text">text</Button>
        <Button variant="ghost">ghost</Button>
      </div>
      <h3 className="sb-h3">States</h3>
      <div className="flex items-center gap-2">
        <Button disabled={true}>disabled</Button>
        <Button loading={false}>isLoading false</Button>
        <Button loading={true} size="small">
          isLoading true
        </Button>
        <Button loading={true} size="medium" color="gray">
          isLoading true
        </Button>
        <Button loading={true} size="large" color="gray-alpha">
          isLoading true
        </Button>
      </div>
      <h3 className="sb-h3">Width</h3>
      <div className="grid w-lg grid-cols-2 gap-2">
        <Button width="fit">fit</Button>
        <Button width="full">full</Button>
      </div>

      <h3 className="sb-h3">As child</h3>
      <div className="flex items-center gap-2">
        <Button variant="contained" color="gray" asChild>
          <a>as link</a>
        </Button>
        <Button variant="light" color="gray" asChild>
          <a>as link</a>
        </Button>
        <Button variant="outlined" color="gray" asChild>
          <a>as link</a>
        </Button>
        <Button variant="text" color="gray" asChild>
          <a>as link</a>
        </Button>
        <Button variant="ghost" color="gray" asChild>
          <a>as link</a>
        </Button>
      </div>
      <h3 className="sb-h3">Icons</h3>
      <div className="mb-4 flex items-center gap-4">
        <Button icon variant="contained" color="gray">
          <i className="fe-cancel" aria-hidden="true"></i>
        </Button>
        <Button icon variant="outlined" color="gray">
          <i className="fe-cancel" aria-hidden="true"></i>
        </Button>
        <Button icon variant="text" color="gray">
          <i className="fe-cancel" aria-hidden="true"></i>
        </Button>
        <Button icon variant="ghost" color="gray">
          <i className="fe-cancel" aria-hidden="true"></i>
        </Button>
        <Button variant="contained" color="gray" icon>
          <i className="fe-cancel" aria-hidden="true"></i>
          <span>Cancel</span>
        </Button>
        <Button icon color="gray" loading={true}>
          <i className="fe-cancel" aria-hidden="true"></i>
        </Button>
        <Button icon color="gray" disabled={true}>
          <Loader color="gray" />
        </Button>
      </div>
      <div className="mb-4 flex items-center gap-4">
        <Button icon variant="contained">
          <i className="fe-cancel" aria-hidden="true"></i>
        </Button>
        <Button icon variant="outlined">
          <i className="fe-cancel" aria-hidden="true"></i>
        </Button>
        <Button icon variant="text">
          <i className="fe-cancel" aria-hidden="true"></i>
        </Button>
        <Button icon variant="ghost">
          <i className="fe-cancel" aria-hidden="true"></i>
        </Button>
        <Button variant="contained" icon>
          <i className="fe-cancel" aria-hidden="true"></i>
          <span>Cancel</span>
        </Button>
        <Button icon color="yellow" loading={true}>
          <i className="fe-cancel" aria-hidden="true"></i>
        </Button>{" "}
        <Button icon color="yellow" disabled={true}>
          <Loader color="yellow" />
        </Button>
      </div>
      <div className="mb-4 flex items-center gap-4">
        <Button icon variant="contained" color="gray" size="small">
          <i className="fe-cancel text-body-sm" aria-hidden="true"></i>
        </Button>
        <Button icon variant="contained" color="gray" size="medium">
          <i className="fe-cancel" aria-hidden="true"></i>
        </Button>
        <Button icon variant="contained" color="gray" size="large">
          <i className="fe-cancel text-body-2xl" aria-hidden="true"></i>
        </Button>
        <Button
          icon
          variant="contained"
          color="gray"
          size="custom"
          className="h-(--h-button) justify-center rounded-full [--h-button:6rem]"
        >
          <i className="fe-cancel text-body-3xl" aria-hidden="true"></i>
        </Button>
      </div>
      <h3 className="sb-h3">Custom</h3>
      <div className="mb-4 flex flex-wrap items-center gap-4">
        <Button size="custom" className="rounded-2xl">
          Text without margin
        </Button>
        <Button size="custom" className="rounded-2xl p-4">
          Text with margin
        </Button>
        <Button size="custom" className="rounded-2xl p-4">
          Long text
          <br /> with multiple
          <br />
          lines
        </Button>
        <Button icon size="small">
          <img src="/profil.jpg" width={200} height={200} className="rounded-full" />
        </Button>
        <Button icon size="medium">
          <img src="/profil.jpg" width={200} height={200} className="rounded-full" />
        </Button>
        <Button icon color="gray" size="small">
          <img src="/profil.jpg" width={200} height={200} className="rounded-full p-0.5" />
        </Button>
        <Button icon color="gray" size="medium">
          <img src="/profil.jpg" width={200} height={200} className="rounded-full p-1" />
        </Button>
        <Button icon color="gray" variant="text" size="medium">
          <img src="/profil.jpg" width={200} height={200} className="rounded-full p-1" />
        </Button>
        <Button icon color="gray" variant="text" size="large">
          <img src="/profil.jpg" width={200} height={200} className="rounded-full p-1" />
        </Button>
      </div>
      <h3 className="sb-h3">Class only</h3>
      <div className="mb-4 flex items-center gap-4">
        <div className={buttonVariants()} data-color="yellow" tabIndex={0}>
          simple &lt;div&gt;
        </div>
        <button className={buttonVariants()} data-color="gray">
          simple &lt;button&gt;
        </button>
      </div>
      <h3 className="sb-h3">HrefButton</h3>
      <div className="mb-4 flex items-center gap-4">
        <HrefButton href="#">simple &lt;a&gt;</HrefButton>
      </div>
    </div>
  );
};

export const Tables = () => {
  const tableDefaultState = (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHeaderCell>
            <></>
          </TableHeaderCell>
          {colors.map((color) => (
            <TableHeaderCell key={color}>{color}</TableHeaderCell>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {variants.map((variant) => (
          <TableRow key={variant}>
            <TableCell>{variant}</TableCell>
            {colors.map((color) => (
              <TableCell key={color} label={color}>
                <div className="flex gap-2">
                  <Button variant={variant} color={color}>
                    Lorem
                  </Button>
                </div>
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  const tableSelectedState = (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHeaderCell>
            <></>
          </TableHeaderCell>
          {colors.map((color) => (
            <TableHeaderCell key={color}>{color}</TableHeaderCell>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {variants.map((variant) => (
          <TableRow key={variant}>
            <TableCell>{variant}</TableCell>
            {colors.map((color) => (
              <TableCell key={color} label={color}>
                <div className="flex gap-2">
                  <Button selected variant={variant} color={color}>
                    Lorem
                  </Button>
                </div>
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  return (
    <div>
      <h3 className="sb-h3">Default state with Melodineo bg</h3>
      <div className="bg-[url(/bg/yellow-squircle-smooth-80.webp)] bg-center p-2">
        <div className="bg-[url(/bg/noise.png)] ">{tableDefaultState}</div>
      </div>

      <h3 className="sb-h3">Selected state with Melodineo bg</h3>
      <div className="bg-[url(/bg/yellow-squircle-smooth-80.webp)] bg-center p-2">
        <div className="bg-[url(/bg/noise.png)] ">{tableSelectedState}</div>
      </div>

      <h3 className="sb-h3">Default state</h3>
      {tableDefaultState}
      <h3 className="sb-h3">Only Selected state</h3>
      {tableSelectedState}

      <h3 className="sb-h3">Default state with Map</h3>
      <div className="bg-[url(/bg-map.jpg)] p-2">{tableDefaultState}</div>

      <h3 className="sb-h3">Selected state with Map</h3>
      <div className="bg-[url(/bg-map.jpg)] p-2">{tableSelectedState}</div>
    </div>
  );
};
