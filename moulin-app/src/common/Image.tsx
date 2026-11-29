import { Box } from '@mui/material';
import type { JSX } from 'react';

export interface ImageProps {
    src: string;
    alt: string;
    width?: string | number;
    height?: string | number;
    style?: React.CSSProperties;
    onClick?: () => void;
}

export const Image = ({
    src,
    alt,
    width = '100%',
    height = '100%',
    style,
    onClick,
}: ImageProps): JSX.Element => {
    return (
        <Box
            sx={{
                position: 'relative',
                width,
                height,
                overflow: 'hidden',
            }}
            onClick={onClick}
        >
            <img
                src={src}
                alt={alt}
                loading="eager"
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    ...style,
                }}
            />
        </Box>
    );
};
