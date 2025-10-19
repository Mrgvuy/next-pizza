import React from 'react';
import { Container } from './index';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Button, Input } from '../ui';
import { ArrowRight, ShoppingCart, User } from 'lucide-react';

interface Props {
  className?: string;
}

export const Header: React.FC<Props> = ({ className }) => {
  return (
    <header className={cn('border border-b', className)}>
      <Container className="flex justify-between items-center py-8">
        {/* Left side */}
        <div className="flex gap-4">
          <Image src="/logo.png" alt="Logo" width={35} height={35}></Image>
          <div className="flex flex-col">
            <h1 className="font-black text-2xl uppercase">next pizza</h1>
            <p className="text-sm text-gray-400 leading-3">вкусней уже некуда</p>
          </div>
        </div>
        {/* Mid side */}
        <Input className="w-70"></Input>
        {/* Right side */}
        <div className="flex justify-between items-center gap-3">
          <Button className="flex items-center justify-center rounded-2xl gap-1" variant="outline">
            <User size={16} />
            Войти
          </Button>
          <div className="group relative">
            <Button className="rounded-2xl" variant="default">
              <b>500$</b>
              <span className="h-full w-[1px] bg-white/30 mx-3"></span>
              <div className="flex items-center gap-1 transition duration-300 group-hover:opacity-0">
                <ShoppingCart className="relative" size={16} />
                <b>3</b>
              </div>
              <ArrowRight
                size={20}
                className="absolute right-5 transition duration-300 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
              />
            </Button>
          </div>
        </div>
      </Container>
    </header>
  );
};
