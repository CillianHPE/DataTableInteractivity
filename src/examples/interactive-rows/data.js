const statuses = ['OK', 'OK', 'OK', 'Warning', 'OK', 'Critical', 'OK', 'Warning'];
const pools = ['Pool A', 'Pool B', 'Pool C', 'Pool D'];
const raidLevels = ['RAID 6', 'RAID 1', 'RAID 5'];

// Mock data, generated so every page shows the same 40 volume sets.
export const volumeSets = Array.from({ length: 40 }, (_, index) => ({
  name: `Volume set ${index + 1}`,
  status: statuses[index % statuses.length],
  volumes: ((index * 7) % 23) + 1,
  pool: pools[index % pools.length],
  raid: raidLevels[index % raidLevels.length],
  capacity: (((index * 13) % 17) + 1) * 256,
}));

export const dataProperties = {
  name: { label: 'Name' },
  status: { label: 'Status', options: ['Critical', 'Warning', 'OK'] },
  volumes: { label: 'Volumes' },
  pool: { label: 'Pool', options: pools },
  raid: { label: 'RAID level', options: raidLevels },
  capacity: { label: 'Capacity (GiB)' },
};
