import React from 'react';

// Link tới một kênh chính thức (xem services/publicInfo). Kênh web mở tab
// mới; mailto: và tel: mở ngay tại chỗ.
const PublicChannelLink = ({ channel, className, children }) =>
  channel.external ? (
    <a
      className={className}
      href={channel.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  ) : (
    <a className={className} href={channel.href}>
      {children}
    </a>
  );

export default PublicChannelLink;
