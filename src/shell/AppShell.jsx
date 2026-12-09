import { Fragment, useContext, useState } from 'react';
import {
  Anchor,
  Box,
  Button,
  CheckBox,
  Header,
  Main,
  Menu,
  Nav,
  ResponsiveContext,
  Text,
} from 'grommet';
import {
  Element,
  Menu as MenuIcon,
  Sidebar as SidebarIcon,
} from '@hpe-design/icons-grommet';

const REPO_URL = 'https://github.com/CillianHPE/DataTableInteractivity';

const NavItem = ({ example, active }) => (
  <Button
    plain
    href={`#${example.path}`}
    aria-current={active ? 'page' : undefined}
    hoverIndicator={active ? undefined : 'background-hover'}
    style={{ borderRadius: '6px' }}
  >
    <Box
      direction="row"
      gap="3xsmall"
      pad="3xsmall"
      round="xsmall"
      background={active ? 'background-active' : undefined}
    >
      {/* Selected indicator. The space is kept so labels stay aligned. */}
      <Box
        width="4px"
        flex={false}
        round="full"
        background={active ? 'brand' : undefined}
      />
      <Box>
        <Text weight={active ? 500 : undefined} color="text-strong">
          {example.label}
        </Text>
        {example.description && (
          <Text size="small" color="text-weak">
            {example.description}
          </Text>
        )}
      </Box>
    </Box>
  </Button>
);

const NavigationMenu = ({ title, groups, path, open, onToggle }) => (
  <Box
    as="aside"
    flex={false}
    width={open ? '256px' : undefined}
    background="background-back"
    round="medium"
    pad={{ horizontal: '3xsmall', bottom: 'xsmall' }}
    overflow="auto"
  >
    <Box
      direction="row"
      align="center"
      justify="between"
      gap="small"
      height="56px"
      flex={false}
      pad={{ left: open ? 'small' : '3xsmall', right: '3xsmall' }}
    >
      {open && (
        <Text size="large" weight={500} color="text-strong">
          {title}
        </Text>
      )}
      <Button
        kind="secondary"
        icon={<SidebarIcon />}
        a11yTitle={open ? 'Collapse navigation' : 'Expand navigation'}
        aria-expanded={open}
        onClick={onToggle}
      />
    </Box>
    {open &&
      groups.map((group, index) => (
        <Fragment key={group.label}>
          {index > 0 && (
            <Box
              flex={false}
              margin={{ horizontal: 'xsmall', vertical: 'xsmall' }}
              border={{ side: 'top', color: 'border-weak' }}
            />
          )}
          <Nav aria-label={group.label} gap="4xsmall" flex={false}>
            <Box pad={{ horizontal: 'xsmall', top: 'xsmall', bottom: '4xsmall' }}>
              <Text size="small" weight={500} color="text-weak">
                {group.label}
              </Text>
            </Box>
            {group.examples.map((example) => (
              <NavItem
                key={example.path}
                example={example}
                active={example.path === path}
              />
            ))}
          </Nav>
        </Fragment>
      ))}
  </Box>
);

const AppShell = ({
  appName,
  navTitle,
  groups,
  path,
  contained,
  onContainedChange,
  children,
}) => {
  const size = useContext(ResponsiveContext);
  const [navOpen, setNavOpen] = useState(true);
  const compact = ['xsmall', 'small'].includes(size);

  return (
    <Box height="100vh" background="background-front">
      <Header
        flex={false}
        height="60px"
        border={{ side: 'bottom', color: 'border-weak' }}
        pad={{ horizontal: compact ? 'medium' : 'xlarge' }}
      >
        <Box direction="row" gap="small" align="center">
          {compact && (
            <Menu
              a11yTitle="Navigation"
              icon={<MenuIcon />}
              items={groups.flatMap((group) =>
                group.examples.map((example) => ({
                  label: example.label,
                  href: `#${example.path}`,
                })),
              )}
            />
          )}
          <Element size="24px" color="brand" aria-hidden="true" />
          <Text size="large" color="text-strong">
            <Text size="large" weight={500} color="text-strong">
              HPE
            </Text>{' '}
            {appName}
          </Text>
        </Box>
        <Box direction="row" gap="medium" align="center">
          <CheckBox
            toggle
            label="Contained styling"
            checked={contained}
            onChange={(event) => onContainedChange(event.target.checked)}
          />
          <Anchor
            href={REPO_URL}
            label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
          />
        </Box>
      </Header>
      <Box direction="row" flex pad={compact ? undefined : 'xsmall'} gap="xsmall">
        {!compact && (
          <NavigationMenu
            title={navTitle}
            groups={groups}
            path={path}
            open={navOpen}
            onToggle={() => setNavOpen(!navOpen)}
          />
        )}
        <Main flex overflow="auto" style={{ minWidth: 0 }}>
          {children}
        </Main>
      </Box>
    </Box>
  );
};

export default AppShell;
