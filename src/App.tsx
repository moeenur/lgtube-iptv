import Button from '@enact/sandstone/Button';
import Input from '@enact/sandstone/Input';
import Item from '@enact/sandstone/Item';
import Scroller from '@enact/sandstone/Scroller';
import { useCallback, useMemo, useRef, useState } from 'react';
import Hls from 'hls.js';
import { parseM3u } from './playlist';
import type { Channel } from './types';

const sampleChannels: Channel[] = [
  {
    id: 'nasa-tv',
    name: 'NASA TV',
    group: 'Sample',
    streamUrl: 'https://nasa-i.akamaihd.net/hls/live/253565/NASA-NTV1-Public/master.m3u8',
  },
  {
    id: 'big-buck-bunny',
    name: 'Big Buck Bunny',
    group: 'Sample',
    streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
  },
];

function App() {
  const [playlistUrl, setPlaylistUrl] = useState('');
  const [channels, setChannels] = useState<Channel[]>(sampleChannels);
  const [activeChannelId, setActiveChannelId] = useState(sampleChannels[0].id);
  const [status, setStatus] = useState('Ready');
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);

  const activeChannel = useMemo(
    () => channels.find((channel) => channel.id === activeChannelId) ?? channels[0],
    [activeChannelId, channels],
  );

  const playChannel = useCallback((channel: Channel) => {
    const video = videoRef.current;

    setActiveChannelId(channel.id);
    setStatus(`Tuning ${channel.name}`);

    if (!video) {
      return;
    }

    hlsRef.current?.destroy();
    hlsRef.current = null;

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = channel.streamUrl;
      void video.play();
      return;
    }

    if (Hls.isSupported()) {
      const hls = new Hls({ lowLatencyMode: true });
      hls.loadSource(channel.streamUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        void video.play();
      });
      hls.on(Hls.Events.ERROR, (_, data) => {
        setStatus(data.fatal ? 'Playback error' : 'Recovering stream');
      });
      hlsRef.current = hls;
      return;
    }

    video.src = channel.streamUrl;
    void video.play();
  }, []);

  const loadPlaylist = useCallback(async () => {
    if (!playlistUrl.trim()) {
      setChannels(sampleChannels);
      setActiveChannelId(sampleChannels[0].id);
      setStatus('Loaded sample channels');
      return;
    }

    setStatus('Loading playlist');

    try {
      const response = await fetch(playlistUrl.trim());

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const playlist = await response.text();
      const parsedChannels = parseM3u(playlist);

      if (parsedChannels.length === 0) {
        throw new Error('No playable channels found');
      }

      setChannels(parsedChannels);
      setActiveChannelId(parsedChannels[0].id);
      setStatus(`Loaded ${parsedChannels.length} channels`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Could not load playlist');
    }
  }, [playlistUrl]);

  const tuneNext = useCallback(
    (direction: 1 | -1) => {
      const index = channels.findIndex((channel) => channel.id === activeChannelId);
      const nextIndex = (index + direction + channels.length) % channels.length;
      playChannel(channels[nextIndex]);
    },
    [activeChannelId, channels, playChannel],
  );

  const onRemoteKey = useCallback(
    (event: React.KeyboardEvent<HTMLElement>) => {
      if (event.key === 'ArrowRight' || event.key === 'ChannelUp') {
        tuneNext(1);
      }

      if (event.key === 'ArrowLeft' || event.key === 'ChannelDown') {
        tuneNext(-1);
      }
    },
    [tuneNext],
  );

  return (
    <main className="app" onKeyDown={onRemoteKey} tabIndex={-1}>
      <section className="playerSurface" aria-label="IPTV player">
        <div className="playerFrame">
          <video
            ref={videoRef}
            className="video"
            controls
            playsInline
            poster=""
            onCanPlay={() => setStatus('Playing')}
            onWaiting={() => setStatus('Buffering')}
          />
          <div className="nowPlaying">
            <span>{activeChannel?.group ?? 'IPTV'}</span>
            <strong>{activeChannel?.name ?? 'Choose a channel'}</strong>
          </div>
        </div>
      </section>

      <aside className="rail" aria-label="Channel controls">
        <header className="brand">
          <span>LGTube</span>
          <strong>IPTV</strong>
        </header>

        <div className="playlistControls">
          <Input
            aria-label="Playlist URL"
            placeholder="M3U playlist URL"
            value={playlistUrl}
            onChange={({ value }) => setPlaylistUrl(value)}
          />
          <Button size="small" onClick={loadPlaylist}>
            Load
          </Button>
        </div>

        <div className="status" role="status">
          {status}
        </div>

        <Scroller className="channelList">
          {channels.map((channel) => (
            <Item
              key={channel.id}
              className={channel.id === activeChannelId ? 'selectedChannel' : undefined}
              onClick={() => playChannel(channel)}
            >
              <span>{channel.name}</span>
              <small>{channel.group}</small>
            </Item>
          ))}
        </Scroller>
      </aside>
    </main>
  );
}

export default App;
