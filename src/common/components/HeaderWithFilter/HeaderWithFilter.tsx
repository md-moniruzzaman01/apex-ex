import { NavLink, useNavigate } from 'react-router-dom';
import Button from '../Button';
import { useState } from 'react';
import { HeaderWithFilterProps } from './config/types';
import InputWithValue from '../InputWithValue';
import StatusGroup from '../StatusGroup';
import Filter from '../Filter';

const HeaderWithFilter: React.FC<HeaderWithFilterProps> = ({
  name,
  link,
  btnName,
  btnValues,
  isFilter = true,
  isSearch = true,
}) => {
  const [activeRoute, setActiveRoute] = useState('');
  const navigate = useNavigate();

  const setQuery = (paramName: string, paramValue: string) => {
    const queryParams = new URLSearchParams(window.location.search);
    if (paramValue === '') {
      queryParams.delete(paramName);
      queryParams.delete('searchTerm');
    } else {
      queryParams.set(paramName, paramValue);
    }
    navigate(`?${queryParams.toString()}`);
  };

  const handleFilter = (route: string) => {
    setQuery('searchTerm', route);
    setActiveRoute(route);
  };

  return (
    <div>
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-shadeOfGray dark:text-solidWhite">
            {name}
          </h2>
          <hr className="w-48 border-shadeOfGray dark:border-solidWhite border-b" />
        </div>
        {isSearch && (
          <div className="flex items-center gap-2">
            <div className="relative">
              <InputWithValue
                className="pr-7"
                value={activeRoute}
                onChange={e => setActiveRoute(e.target.value)}
                inputName="searchTerm"
                inputPlaceholder="Search"
              />
              {activeRoute && (
                <Button
                  onClick={() => setActiveRoute('')}
                  transparent
                  className="!absolute right-2 top-0 bottom-0 !text-solidBlack border-l-2 !my-2  !pl-2"
                >
                  &#10005;
                </Button>
              )}
            </div>
            <div>
              <Button onClick={() => handleFilter(activeRoute)} primary>
                Search
              </Button>
            </div>
          </div>
        )}
        <div className="flex justify-between items-center gap-2">
          <div>
            {link && (
              <NavLink to={`${link}`}>
                <div>
                  <Button secondary>{btnName}</Button>
                </div>
              </NavLink>
            )}
          </div>
          {isFilter && <Filter />}
        </div>
      </div>
      {btnValues && (
        <div className="pt-5">
          <StatusGroup btnValues={btnValues} />
        </div>
      )}
    </div>
  );
};

export default HeaderWithFilter;
