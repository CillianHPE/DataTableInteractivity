import { useContext } from 'react';
import {
  Anchor,
  Box,
  Button,
  Header,
  Main,
  Menu,
  Nav,
  ResponsiveContext,
  Text,
} from 'grommet';
import { Element, Menu as MenuIcon } from '@hpe-design/icons-grommet';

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
      pad={{ horizontal: 'small', vertical: 'xsmall' }}
      round="xsmall"
      background={active ? 'background-active' : undefined}
    >
      <Text weight={active ? 500 : undefined} color="text-strong">
        {example.label}
      </Text>
    </Box>
  </Button>
);

const SideNav = ({ groups, path }) => (
  <Box
    as="aside"
    width="small"
    flex={false}
    background="background-front"
    border={{ side: 'right', color: 'border-weak' }}
    pad={{ vertical: 'medium', horizontal: 'small' }}
    gap="medium"
    overflow="auto"
  >
    {groups.map((group) => (
      <Nav key={group.label} aria-label={group.label} gap="3xsmall">
        <Box pad={{ horizontal: 'small', bottom: '3xsmall' }}>
          <Text size="small" color="text-weak" weight={500}>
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
    ))}
  </Box>
);

const AppShell = ({ groups, path, children }) => {
  const size = useContext(ResponsiveContext);
  const compact = ['xsmall', 'small'].includes(size);

  return (
    <Box height="100vh" background="background-back">
      <Header
        flex={false}
        background="background-front"
        border={{ side: 'bottom', color: 'border-weak' }}
        pad={{ horizontal: 'medium', vertical: 'small' }}
      >
        <Box direction="row" gap="small" align="center">
          {compact && (
            <Menu
              a11yTitle="Examples"
              icon={<MenuIcon />}
              items={groups.flatMap((group) =>
                group.examples.map((example) => ({
                  label: example.label,
                  href: `#${example.path}`,
                })),
              )}
            />
          )}
          <Element color="brand" aria-hidden="true" />
          <Text weight={500} color="text-strong">
            DataTable examples
          </Text>
        </Box>
        <Anchor
          href={REPO_URL}
          label="GitHub"
          target="_blank"
          rel="noopener noreferrer"
        />
      </Header>
      <Box direction="row" flex>
        {!compact && <SideNav groups={groups} path={path} />}
        <Main overflow="auto">{children}</Main>
      </Box>
    </Box>
  );
};

export default AppShell;
